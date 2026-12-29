import { createHash, createHmac, randomUUID, timingSafeEqual } from "node:crypto";
import { providerConflict, type EmailPayload, type EmailProvider } from "./email-provider";
import type { InquiryInput, InquiryConflictCode } from "./inquiry";

export const SOURCE = "show-me-electrical-website";
export const INTAKE = "https://iokcopiyzajigvhwexhe.supabase.co/functions/v1/inquiry-intake";
export const PAGE = "https://showmeelectrical.com/contact";
export const PENDING = "showme-intake/v1/pending/";
const EMAIL = "showme-intake/v1/email/";
const DONE = "showme-intake/v1/done/";
const CRM = "showme-intake/v1/crm/";
const BLOCKED = "showme-intake/v1/blocked/";
const CRM_CAPTURED = "showme-intake/v1/crm-captured/";
export const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
// A reserved namespace unreachable through the legacy browser-UUID route.
// Both CRM submission_id and email provider key include this full prefix.
const FRESH_ID = /^v2-[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const validRecordId = (id:string) => UUID.test(id) || FRESH_ID.test(id);
const TOKEN_LIFETIME = 7 * 24 * 60 * 60 * 1000;
function signIdentity(id:string, issued:number, data:InquiryInput, secret:string) {
  return createHmac("sha256",secret).update(JSON.stringify(["showme-fresh-intake/v2", SOURCE, id, issued, data.name, data.email, data.phone, data.service, data.details])).digest("hex");
}
// Issuance does not persist or deliver anything. A lost issue response is safe
// to replace; after submission starts the browser retains the same signed token.
export function issueFreshIdentity(data:InquiryInput, secret:string, now=Date.now()) {
  const id="v2-"+randomUUID();
  return id+"."+now+"."+signIdentity(id,now,data,secret);
}
export function verifyFreshIdentity(raw:unknown,data:InquiryInput,secret:string,now=Date.now()):string|null {
  if(typeof raw!=="string" || raw.length>128) return null;
  const [id,at,sig,...rest]=raw.split(".");
  const issued=Number(at);
  if(rest.length || !FRESH_ID.test(id) || !/^\d{13}$/.test(at??"") || !/^[a-f0-9]{64}$/.test(sig??"") || issued>now+60_000 || now-issued>TOKEN_LIFETIME) return null;
  return secretMatches(sig,signIdentity(id,issued,data,secret))?id:null;
}
const RETRY_WINDOW = 23 * 60 * 60 * 1000;
type Fingerprint = { fingerprint: string };
export type RecordV1 = Fingerprint & { id: string; createdAt: string; data: InquiryInput; payload: EmailPayload };
type Receipt = Fingerprint & { emailId: string };
type CrmReceipt = Receipt & { inquiryId: string };
type Complete = Receipt & { inquiryId: string };
type Captured = Fingerprint & { inquiryId: string };
export interface Store {
  read<T>(key: string): Promise<T | null>;
  /** Create-only, atomically; returns false if already present. */
  create<T>(key: string, value: T): Promise<boolean>;
  remove(key: string): Promise<void>;
  list(cursor?: string): Promise<{ keys: string[]; cursor?: string }>;
}
export type Config = { token: string; blobToken: string; retrySecret: string };
export function config(env: Record<string,string|undefined>, sourceLabel: string): Config | null {
  if (env.VERCEL_ENV !== "production" || env.SHOWME_COMPASS_INTAKE_ENABLED !== "true") return null;
  if (sourceLabel !== "showmeelectrical.com/contact" || env.SHOWME_COMPASS_INTAKE_URL !== INTAKE ||
      !env.SHOWME_COMPASS_SOURCE_TOKEN || !env.SHOWME_COMPASS_BLOB_TOKEN || !env.SHOWME_COMPASS_RETRY_SECRET ||
      env.SHOWME_COMPASS_RETRY_SECRET.length < 32) {
    throw new Error("showme intake config invalid");
  }
  return {token: env.SHOWME_COMPASS_SOURCE_TOKEN, blobToken: env.SHOWME_COMPASS_BLOB_TOKEN, retrySecret: env.SHOWME_COMPASS_RETRY_SECRET};
}
export function secretMatches(a: string, b: string) {
  return timingSafeEqual(createHash("sha256").update(a).digest(), createHash("sha256").update(b).digest()) && !!a && !!b;
}
const hash = (id: string, data: InquiryInput, p: EmailPayload) => createHash("sha256").update(JSON.stringify([
  id, data.name, data.email, data.phone, data.service, data.details,
  p.from, p.to, p.replyTo ?? null, p.subject, p.html, p.text,
])).digest("hex");
export function record(id: string, data: InquiryInput, payload: EmailPayload, now = Date.now()): RecordV1 {
  if (!validRecordId(id)) throw new Error("invalid submission id");
  return { id, data, payload, createdAt: new Date(now).toISOString(), fingerprint: hash(id, data, payload) };
}
function check(r: RecordV1, expectedId: string) {
  if (!r || r.id !== expectedId || !validRecordId(r.id) || !Number.isFinite(Date.parse(r.createdAt)) ||
      r.fingerprint !== hash(r.id, r.data, r.payload)) throw new Error("outbox integrity");
}
const key = (prefix: string, id: string) => prefix + id + ".json";
export type Mirror = (r: RecordV1, status: "accepted" | "failed" | "not_reported", emailId?: string) => Promise<string>;
export function crmMirror(token: string, send: typeof fetch = fetch): Mirror {
  return async (r, status, emailId) => {
    const result = await send(INTAKE, {
      method: "POST", redirect: "error", signal: AbortSignal.timeout(10000),
      headers: {"Content-Type":"application/json","Authorization":"Bearer "+token,"X-Compass-Source":SOURCE},
      body: JSON.stringify({submission_id:r.id, name:r.data.name, email:r.data.email || null,
        phone:r.data.phone || null, service_type:r.data.service || null, message:r.data.details, page_url:PAGE,
        submitted_at:r.createdAt, email_status:status, email_provider_id:emailId || null}),
    });
    if (!result.ok) throw new Error("crm receipt rejected");
    const v = await result.json() as {ok?:unknown;inquiry_id?:unknown;duplicate?:unknown};
    if (v.ok !== true || typeof v.inquiry_id !== "string" || !UUID.test(v.inquiry_id) || typeof v.duplicate !== "boolean")
      throw new Error("crm receipt invalid");
    return v.inquiry_id;
  };
}
export type AttentionReason = "provider_payload_conflict" | "expired_email_crm_unverified" | "expired_email_crm_captured";
export type Outcome = { emailId?: string; crmId?: string; complete: boolean; conflict?: InquiryConflictCode; attention?: boolean; attentionReason?: AttentionReason };
type Deps = { store: Store; provider: EmailProvider; mirror: Mirror; now?: () => number; log?: (code: string, id: string) => void };
function same(v: Fingerprint,r: RecordV1) { return v.fingerprint === r.fingerprint; }
export async function accept(r: RecordV1, d: Deps): Promise<Outcome> {
  check(r,r.id);
  const {store} = d;
  const done = await store.read<Complete>(key(DONE,r.id));
  if (done) return same(done,r) ? {emailId:done.emailId,complete:true} : {complete:false,conflict:"submission_changed"};
  const k=key(PENDING,r.id);
  if (!await store.create(k,r)) {
    const old=await store.read<RecordV1>(k);
    if (!old) {
      const completed=await store.read<Complete>(key(DONE,r.id));
      if (!completed) return {complete:false,conflict:"in_progress"};
      return same(completed,r) ? {emailId:completed.emailId,complete:true} : {complete:false,conflict:"submission_changed"};
    }
    check(old,r.id);
    if (!same(old,r)) return {complete:false,conflict:"submission_changed"};
    r=old;
  }
  return deliver(r,d);
}
export async function deliver(r: RecordV1,d: Deps): Promise<Outcome> {
  check(r,r.id);
  const {store,provider,mirror}=d;
  const log=d.log??(()=>{});
  const fresh=FRESH_ID.test(r.id);
  const capturedKey=key(CRM_CAPTURED,r.id);
  const pending=key(PENDING,r.id), emailKey=key(EMAIL,r.id), doneKey=key(DONE,r.id), blockedKey=key(BLOCKED,r.id), crmKey=key(CRM,r.id);
  const done=await store.read<Complete>(doneKey);
  if (done) {
    if (!same(done,r)) throw new Error("outbox integrity");
    await store.remove(pending).catch(()=>log("cleanup_pending",r.id));
    return {emailId:done.emailId,complete:true};
  }
  const captured=fresh?await store.read<Captured>(capturedKey):null;
  if(captured && (!same(captured,r) || !UUID.test(captured.inquiryId))) throw new Error("outbox integrity");
  const blocked=await store.read<Fingerprint>(blockedKey);
  if (blocked) {
    if (!same(blocked,r)) throw new Error("outbox integrity");
    return {complete:false,attention:true,conflict:"submission_changed",attentionReason:"provider_payload_conflict",...(captured?{crmId:captured.inquiryId}:{})};
  }
  let receipt=await store.read<Receipt>(emailKey);
  if (receipt && (!same(receipt,r) || typeof receipt.emailId!=="string" || !receipt.emailId)) throw new Error("outbox integrity");
  const priorCrm=await store.read<CrmReceipt>(crmKey);
  if (priorCrm && (!same(priorCrm,r) || !UUID.test(priorCrm.inquiryId) || typeof priorCrm.emailId!=="string" || !priorCrm.emailId || (receipt && priorCrm.emailId!==receipt.emailId) || (captured && captured.inquiryId!==priorCrm.inquiryId))) throw new Error("outbox integrity");
  // This durable receipt is created only after matching email acceptance and
  // a successful CRM commit. If finalization was interrupted, both effects
  // are already proven. The original email receipt need not still be present.
  if (priorCrm) receipt={fingerprint:priorCrm.fingerprint,emailId:priorCrm.emailId};
  const expired=(d.now??Date.now)()-Date.parse(r.createdAt)>=RETRY_WINDOW;
  if (!receipt) {
    // Never retry an uncertain provider submission past its 24-hour key window.
    if (expired && !fresh) {
      // A legacy browser UUID may have been used before the durable route.
      // Without acceptance or an exact CRM receipt, neither an expired key nor
      // this local fingerprint proves which payload was delivered. Do not blind
      // mirror, resend, or discard the record. Operators must reconcile it.
      log("expired_email_crm_unverified_attention",r.id);
      return {complete:false,attention:true,attentionReason:"expired_email_crm_unverified"};
    }
    if(!expired) try {
      const sent=await provider.send(r.payload,{idempotencyKey:"inquiry/"+r.id});
      const conflict=providerConflict(sent.error);
      if (conflict==="submission_changed") {
        // The old email-only route may have previously used this key; do not mirror a changed payload.
        await store.create(blockedKey,{fingerprint:r.fingerprint}).catch(()=>log("block_receipt_failed_attention",r.id));
        log("provider_payload_conflict_attention",r.id);
        return {complete:false,conflict,attention:true,attentionReason:"provider_payload_conflict",...(captured?{crmId:captured.inquiryId}:{})};
      }
      if (conflict==="in_progress" && !fresh) return {complete:false,conflict};
      if (!sent.error && sent.data?.id) {
        const candidate={fingerprint:r.fingerprint,emailId:sent.data.id};
        if (!await store.create(emailKey,candidate)) {
          const existing=await store.read<Receipt>(emailKey);
          if (!existing || !same(existing,r) || existing.emailId!==candidate.emailId) throw new Error("email receipt mismatch");
          receipt=existing;
        } else receipt=candidate;
      }
    } catch {
      // Do not infer provider acceptance from a thrown or ambiguous result.
      log("email_or_receipt_retry",r.id);
    }
  }
  // Do not invent failed or accepted status from an unknown provider response.
  // A browser UUID may predate activation, and an ambiguous timeout may conceal
  // a changed-key conflict. Until receipt proves the immutable email payload,
  // retain the original in monitored storage instead of creating a dubious CRM lead.
  if (!receipt) {
    if(!fresh) {
      log("email_identity_unverified_retry",r.id);
      return {complete:false};
    }
    // A fresh ID is server-created, signed, and never accepted by legacy intake.
    // An immutable record stands before any effect. CRM may capture first
    // while email is unavailable; never claim a provider acceptance.
    let inquiryId=captured?.inquiryId;
    if(!inquiryId) try {
      inquiryId=await mirror(r,"not_reported");
      if(!UUID.test(inquiryId)) throw new Error("CRM receipt invalid");
      const candidate={fingerprint:r.fingerprint,inquiryId};
      if(!await store.create(capturedKey,candidate)) {
        const known=await store.read<Captured>(capturedKey);
        if(!known || !same(known,r) || known.inquiryId!==inquiryId) throw new Error("CRM receipt mismatch");
      }
    } catch {
      log("crm_mirror_retry",r.id);
      return expired?{complete:false,attention:true,attentionReason:"expired_email_crm_unverified"}:{complete:false};
    }
    if(expired) {
      log("expired_email_crm_captured_attention",r.id);
      return {complete:false,crmId:inquiryId,attention:true,attentionReason:"expired_email_crm_captured"};
    }
    return {complete:false,crmId:inquiryId};
  }
  // Only the exclusively bound source submits this exact immutable ID and data.
  // A durable accepted email receipt permits CRM-only retries even after 23h.
  // The same source + submission ID is atomic in CRM; never re-send email.
  let inquiryId: string;
  try {
    if (priorCrm) inquiryId=priorCrm.inquiryId;
    else {
      inquiryId=await mirror(r,"accepted",receipt.emailId);
      if (!UUID.test(inquiryId) || (captured && captured.inquiryId!==inquiryId)) throw new Error("CRM receipt invalid");
      const candidate={fingerprint:r.fingerprint,emailId:receipt.emailId,inquiryId};
      if (!await store.create(crmKey,candidate)) {
        const known=await store.read<CrmReceipt>(crmKey);
        if (!known || !same(known,r) || known.emailId!==receipt.emailId || known.inquiryId!==inquiryId) throw new Error("CRM receipt mismatch");
      }
    }
  } catch { log("crm_mirror_retry",r.id); return {emailId:receipt.emailId,...(captured?{crmId:captured.inquiryId}:{}),complete:false}; }
  const terminal={fingerprint:r.fingerprint,emailId:receipt.emailId,inquiryId};
  if (!await store.create(doneKey,terminal)) {
    const existing=await store.read<Complete>(doneKey);
    if (!existing || !same(existing,r) || existing.inquiryId!==inquiryId || existing.emailId!==receipt.emailId)
      throw new Error("completion receipt mismatch");
  }
  await store.remove(pending).catch(()=>log("cleanup_pending",r.id));
  return {emailId:receipt.emailId,complete:true};
}
export async function retryPage(d: Deps,cursor?:string) {
  const page=await d.store.list(cursor);
  let complete=0,pending=0,attention=0,expiredCrmUnverified=0,crmCapturedEmailPending=0,expiredEmailCrmCaptured=0;
  let oldestPendingAgeSeconds:number|null=null;
  const now=(d.now??Date.now)();
  const includeAge=(r:RecordV1)=>{const age=Math.max(0,Math.floor((now-Date.parse(r.createdAt))/1000)); oldestPendingAgeSeconds=oldestPendingAgeSeconds===null?age:Math.max(age,oldestPendingAgeSeconds);};
  for (const k of page.keys) {
    const id=k.slice(PENDING.length,-5);
    if (!k.startsWith(PENDING)||!k.endsWith(".json")||!validRecordId(id)) {attention++;continue;}
    try {
      const r=await d.store.read<RecordV1>(k);
      if (!r) continue;
      check(r,id);
      try {
        const out=await deliver(r,d);
        if(out.complete) complete++; else {
          includeAge(r);
          if(out.crmId && !out.emailId) crmCapturedEmailPending++;
          if(out.attention) {
            attention++;
            if(out.attentionReason==="expired_email_crm_unverified") expiredCrmUnverified++;
            if(out.attentionReason==="expired_email_crm_captured") expiredEmailCrmCaptured++;
          } else pending++;
        }
      } catch {includeAge(r);attention++;d.log?.("retry_attention",id);}
    } catch {attention++;d.log?.("retry_attention",id);}
  }
  return {complete,pending,attention,expiredCrmUnverified,crmCapturedEmailPending,expiredEmailCrmCaptured,oldestPendingAgeSeconds,scanned:page.keys.length,cursor:page.cursor};
}

// The route's actual handler, injected for isolated tests. Factories are never
// called on a disabled or unauthorized request; provider availability is
// independent of CRM-only restoration. No secrets or cursor return to caller.
type RetryBox={store:Store;cursor():Promise<string|undefined>;checkpoint(cursor?:string):Promise<void>};
type RetryRequestDeps={
  env:Record<string,string|undefined>;sourceLabel:string;forceMock:boolean;apiKey:string|undefined;
  openStore(token:string):RetryBox;
  providerFor(apiKey:string):EmailProvider;
  mirrorFor(token:string):Mirror;
  now?:()=>number;
  log?:(code:string,id:string)=>void;
  logSummary?:(summary:Record<string,unknown>)=>void;
};
const retryReply=(body:object,status=200)=>Response.json(body,{status,headers:{"Cache-Control":"no-store"}});
export async function runRetryRequest(request:Request,d:RetryRequestDeps) {
  try {
    const c=config(d.env,d.sourceLabel);
    if (!c || d.forceMock || !secretMatches(request.headers.get("authorization")??"","Bearer "+c.retrySecret))
      return retryReply({ok:false},404);
    const apiKey=d.apiKey?.trim();
    const provider:EmailProvider=apiKey?d.providerFor(apiKey):{kind:"resend",async send(){throw new Error("provider_unconfigured");}};
    const box=d.openStore(c.blobToken);
    const result=await retryPage({store:box.store,provider,mirror:d.mirrorFor(c.token),now:d.now,log:d.log},await box.cursor());
    await box.checkpoint(result.cursor);
    const summary={complete:result.complete,pending:result.pending,attention:result.attention,
      expiredCrmUnverified:result.expiredCrmUnverified,crmCapturedEmailPending:result.crmCapturedEmailPending,expiredEmailCrmCaptured:result.expiredEmailCrmCaptured,providerConfigured:!!apiKey,
      oldestPendingAgeSeconds:result.oldestPendingAgeSeconds,scanned:result.scanned,hasMore:!!result.cursor};
    if (!summary.providerConfigured || summary.attention || summary.pending) d.logSummary?.(summary);
    return retryReply({ok:true,...summary});
  } catch {
    d.log?.("retry_unavailable","");
    return retryReply({ok:false,error:"retry_unavailable"},503);
  }
}
