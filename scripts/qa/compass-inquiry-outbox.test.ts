import assert from "node:assert/strict";
import {test} from "node:test";
import {accept,config,crmMirror,record,retryPage,runRetryRequest,secretMatches,issueFreshIdentity,verifyFreshIdentity,INTAKE,SOURCE,PENDING,type Store,type RecordV1,type Mirror} from "../../lib/compass-inquiry-outbox";
import type {EmailProvider, EmailPayload} from "../../lib/email-provider";
const id="12345678-1234-4234-8123-123456789abc";
const crmId="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const data={name:"Synthetic QA",email:"qa@example.invalid",phone:"",service:"",details:"Fixture only"};
const payload:EmailPayload={from:"test@example.invalid",to:["test@example.invalid"],subject:"Fixture",html:"<p>Fixture</p>",text:"Fixture"};
const now=Date.parse("2026-12-29T01:00:00Z");
function fixtures(expected=id){
  const m=new Map<string,unknown>();
  const store:Store={
    async read<T>(key:string){return (m.get(key)??null) as T|null;},
    async create(key,value){if(m.has(key))return false;m.set(key,structuredClone(value));return true;},
    async remove(key){m.delete(key);},
    async list(){return {keys:[...m.keys()].filter(k=>k.startsWith(PENDING))};},
  };
  let sends=0,mirrors=0,mode="ok",crmDown=false,clock=now;
  const crmRows=new Map<string,string>();
  const logs:string[]=[];
  const sentKeys=new Set<string>();
  const provider:EmailProvider={kind:"mock",async send(_p,o){
    sends++; assert.equal(o?.idempotencyKey,"inquiry/"+expected);
    if(mode==="conflict")return {data:null,error:{name:"invalid_idempotent_request",message:"changed idempotency key"}};
    if(mode==="fail")return {data:null,error:{name:"error",message:"fixture"},};
    if(mode==="offline")throw new Error("provider offline");
    sentKeys.add(o!.idempotencyKey!);
    return {data:{id:"receipt"},error:null};
  }};
  const mirror:Mirror=async (r,status,emailId)=>{mirrors++; if(crmDown)throw new Error("offline"); assert.equal(emailId,status==="accepted"?"receipt":undefined);const saved=crmRows.get(r.id);if(saved)assert.equal(saved,r.fingerprint);else crmRows.set(r.id,r.fingerprint);return crmId;};
  return {m,d:{store,provider,mirror,now:()=>clock,log:(code:string)=>logs.push(code)},logs,crmRows,get sends(){return sends},get mirrors(){return mirrors},get distinctSends(){return sentKeys.size},
    setMode(v:string){mode=v;},setCRM(v:boolean){crmDown=v;},advance(hours:number){clock=now+hours*60*60*1000;}};
}
test("production opt-in is exact brand/endpoint, default off, preview off",()=>{
 const env={VERCEL_ENV:"production",SHOWME_COMPASS_INTAKE_ENABLED:"true",SHOWME_COMPASS_INTAKE_URL:INTAKE,SHOWME_COMPASS_SOURCE_TOKEN:"fixture",SHOWME_COMPASS_BLOB_TOKEN:"fixture",SHOWME_COMPASS_RETRY_SECRET:"x".repeat(32)};
 assert(config(env,"showmeelectrical.com/contact"));
 assert.equal(config({...env,VERCEL_ENV:"preview"},"showmeelectrical.com/contact"),null);
 assert.equal(config({...env,SHOWME_COMPASS_INTAKE_ENABLED:"false"},"showmeelectrical.com/contact"),null);
 assert.throws(()=>config(env,"fictional.invalid/contact"));
 assert.throws(()=>config({...env,SHOWME_COMPASS_INTAKE_URL:"https://other.invalid"},"showmeelectrical.com/contact"));
 assert(secretMatches("Bearer demo","Bearer demo"));assert(!secretMatches("demo","x"));
});
test("persist, accept, mirror, tombstone then deduplicate and refuse changed payload",async()=>{
 const f=fixtures(),r=record(id,data,payload,now);
 const first=await accept(r,f.d);
 assert.equal(first.emailId,"receipt");assert(first.complete);assert.equal(f.sends,1);assert.equal(f.mirrors,1);
 assert.equal((await accept(r,f.d)).complete,true);assert.equal(f.sends,1);
 assert.equal((await accept(record(id,{...data,details:"changed"},payload,now),f.d)).conflict,"submission_changed");
 assert.equal([...f.m.keys()].filter(k=>k.startsWith(PENDING)).length,0);
});
test("CRM outage does not resend accepted email; retry mirrors durable receipt",async()=>{
 const f=fixtures();f.setCRM(true);
 assert.deepEqual(await accept(record(id,data,payload,now),f.d),{emailId:"receipt",complete:false});
 assert.equal(f.sends,1); f.setCRM(false);
 assert.equal((await retryPage(f.d)).complete,1);assert.equal(f.sends,1);
});
test("unknown email failure does not fabricate a CRM receipt; matching acceptance later mirrors once",async()=>{
 const f=fixtures();f.setMode("fail");assert.equal((await accept(record(id,data,payload,now),f.d)).complete,false);
 assert.equal(f.mirrors,0);f.setMode("ok");
 assert.equal((await retryPage(f.d)).complete,1);assert.equal(f.mirrors,1);assert.equal(f.distinctSends,1);
});
test("provider changed-key conflict is never mirrored, and retained for review",async()=>{
 const f=fixtures();f.setMode("conflict");
 assert.equal((await accept(record(id,data,payload,now),f.d)).conflict,"submission_changed");
 assert.equal(f.mirrors,0);assert.equal((await retryPage(f.d)).attention,1);assert.equal(f.sends,1);
});
test("unproven expired legacy identity never sends or mirrors; reports manual attention and oldest age",async()=>{
 const f=fixtures();const r=record(id,data,payload,now-24*60*60*1000);
 const result=await accept(r,f.d);
 assert.equal(result.attention,true);assert.equal(result.attentionReason,"expired_email_crm_unverified");
 const page=await retryPage(f.d);
 assert.equal(page.attention,1);assert.equal(page.expiredCrmUnverified,1);
 assert.equal(page.oldestPendingAgeSeconds,24*60*60);
 assert.equal(f.sends,0);assert.equal(f.mirrors,0);
 assert.deepEqual(f.m.get(PENDING+id+".json"),r);
});
test("prolonged CRM outage recovers only the same fingerprinted accepted email, without resend",async()=>{
 const f=fixtures();f.setCRM(true);const r=record(id,data,payload,now);
 assert.deepEqual(await accept(r,f.d),{emailId:"receipt",complete:false});
 f.advance(25);f.setMode("offline");f.setCRM(false);
 assert.equal((await retryPage(f.d)).complete,1);assert.equal(f.sends,1);
 assert.equal(f.crmRows.size,1);assert.equal(f.crmRows.get(id),r.fingerprint);
 assert.equal((await retryPage(f.d)).scanned,0);
 assert.equal((await accept(r,f.d)).emailId,"receipt");assert.equal(f.mirrors,2);
});
test("interrupted completion preserves both proven effects and requires no provider or CRM duplicate",async()=>{
 const f=fixtures(),r=record(id,data,payload,now);const original=f.d.store.create;
 f.d.store.create=async(key,value)=>{if(key.includes("/done/"))throw new Error("finalize outage");return original.call(f.d.store,key,value);};
 await assert.rejects(()=>accept(r,f.d),/finalize outage/);
 assert.equal(f.sends,1);assert.equal(f.mirrors,1);assert.equal(f.crmRows.size,1);
 f.m.delete("showme-intake/v1/email/"+id+".json");
 f.d.store.create=original;f.advance(24);f.setMode("offline");f.setCRM(true);
 assert.equal((await retryPage(f.d)).complete,1);
 assert.equal(f.sends,1);assert.equal(f.mirrors,1);assert.equal(f.crmRows.size,1);
});
test("dual outage followed by CRM recovery after 23h cannot replay unknown legacy email identity",async()=>{
 const f=fixtures();f.setMode("offline");f.setCRM(true);const r=record(id,data,payload,now);
 assert.equal((await accept(r,f.d)).complete,false);
 assert.equal(f.sends,1);assert.equal(f.mirrors,0);
 f.advance(23);f.setCRM(false);
 const result=await retryPage(f.d);
 assert.equal(result.complete,0);assert.equal(result.attention,1);assert.equal(result.expiredCrmUnverified,1);
 assert.equal(result.oldestPendingAgeSeconds,23*60*60);
 assert.equal(f.sends,1);assert.equal(f.mirrors,0);assert.equal(f.crmRows.size,0);
 assert.equal((await accept(record(id,{...data,details:"changed legacy key"},payload,now+25*60*60*1000),f.d)).conflict,"submission_changed");
 assert.deepEqual(f.m.get(PENDING+id+".json"),r);
 assert(f.logs.includes("expired_email_crm_unverified_attention"));
});
test("changed-key conflict remains blocked when CRM returns after expiry",async()=>{
 const f=fixtures();f.setMode("conflict");f.setCRM(true);const r=record(id,data,payload,now);
 assert.equal((await accept(r,f.d)).conflict,"submission_changed");
 f.advance(24);f.setCRM(false);f.setMode("ok");
 assert.equal((await retryPage(f.d)).attention,1);assert.equal(f.sends,1);assert.equal(f.mirrors,0);
});
test("bounded retry page exposes cursor continuation and unresolved age, without assuming next page empty",async()=>{
 const f=fixtures();const r=record(id,data,payload,now-25*60*60*1000);
 await accept(r,f.d);const calls:(string|undefined)[]=[];
 f.d.store.list=async(cursor)=>{calls.push(cursor);return cursor?{keys:[]}:{keys:[PENDING+id+".json"],cursor:"next"};};
 const first=await retryPage(f.d);assert.equal(first.cursor,"next");assert.equal(first.scanned,1);assert.equal(first.attention,1);assert.equal(first.oldestPendingAgeSeconds,25*60*60);
 const second=await retryPage(f.d,first.cursor);assert.equal(second.scanned,0);assert.equal(second.oldestPendingAgeSeconds,null);assert.deepEqual(calls,[undefined,"next"]);
});
test("CRM receives scoped source, never client id or inferred consent; rejects malformed receipt",async()=>{
 const sent:unknown[]=[];
 const fake=async (url:RequestInfo|URL,init?:RequestInit)=>{
   assert.equal(url,INTAKE);assert.equal(init?.redirect,"error");
   const h=new Headers(init?.headers);assert.equal(h.get("x-compass-source"),SOURCE);assert.equal(h.get("authorization"),"Bearer fixture");
   const b=JSON.parse(init!.body as string);assert.equal(b.submission_id,id);assert(!("client_id" in b));assert(!("sms_consent" in b));assert.equal(b.email_status,"accepted");sent.push(b);
   return Response.json({ok:true,inquiry_id:crmId,duplicate:false});
 };
 assert.equal(await crmMirror("fixture",fake)(record(id,data,payload,now),"accepted","receipt"),crmId);
 assert.equal(sent.length,1);await assert.rejects(()=>crmMirror("fixture",async()=>Response.json({ok:true}))(record(id,data,payload,now),"accepted","receipt"));
});
test("no provider call without successful durable write",async()=>{
 const f=fixtures();f.d.store.create=async()=>{throw new Error("disk unavailable");};
 await assert.rejects(()=>accept(record(id,data,payload,now),f.d));assert.equal(f.sends,0);assert.equal(f.mirrors,0);
});
test("tampered pending data fails review and never sends",async()=>{
 const f=fixtures();const r=record(id,data,payload,now);f.m.set(PENDING+id+".json",{...r,data:{...data,details:"tampered"}} as RecordV1);
 assert.equal((await retryPage(f.d)).attention,1);assert.equal(f.sends,0);assert.equal(f.mirrors,0);
});
test("concurrent retries have one logical provider key and one terminal receipt",async()=>{
 const f=fixtures();const r=record(id,data,payload,now);
 const results=await Promise.all([accept(r,f.d),accept(r,f.d)]);
 assert(results.every(x=>x.complete||x.conflict==="in_progress"));assert.equal(f.distinctSends,1);
 assert.equal([...f.m.keys()].filter(k=>k.includes("/done/")).length,1);
});

test("authenticated retry entrypoint drains proven CRM-only recovery without an email API key",async()=>{
 const f=fixtures(),r=record(id,data,payload,now);f.setCRM(true);
 await accept(r,f.d);f.advance(25);f.setCRM(false);
 const env={VERCEL_ENV:"production",SHOWME_COMPASS_INTAKE_ENABLED:"true",SHOWME_COMPASS_INTAKE_URL:INTAKE,SHOWME_COMPASS_SOURCE_TOKEN:"fixture-source",SHOWME_COMPASS_BLOB_TOKEN:"fixture-blob",SHOWME_COMPASS_RETRY_SECRET:"x".repeat(32)};
 let opens=0,providerCreations=0,checkpointed=false;
 const summaries:Record<string,unknown>[]=[];
 const options={env,sourceLabel:"showmeelectrical.com/contact",forceMock:false,apiKey:undefined,now:f.d.now,
  openStore(token:string){assert.equal(token,"fixture-blob");opens++;return {store:f.d.store,async cursor(){return undefined;},async checkpoint(){checkpointed=true;}};},
  providerFor(){providerCreations++;throw new Error("must not create provider");},
  mirrorFor(token:string){assert.equal(token,"fixture-source");return f.d.mirror;},logSummary:(s:Record<string,unknown>)=>summaries.push(s)};
 const request=(token:string)=>new Request("https://example.invalid/api/inquiry-retry",{headers:{authorization:"Bearer "+token}});
 assert.equal((await runRetryRequest(request("wrong"),options)).status,404);assert.equal(opens,0);
 const response=await runRetryRequest(request("x".repeat(32)),options);
 assert.equal(response.status,200);assert.equal(response.headers.get("cache-control"),"no-store");
 const summary=await response.json();
 assert.deepEqual(summary,{ok:true,complete:1,pending:0,attention:0,expiredCrmUnverified:0,crmCapturedEmailPending:0,expiredEmailCrmCaptured:0,providerConfigured:false,oldestPendingAgeSeconds:null,scanned:1,hasMore:false});
 assert.equal(providerCreations,0);assert.equal(f.sends,1);assert.equal(f.crmRows.size,1);assert(checkpointed);assert.equal(summaries.length,1);
});
test("authenticated retry 200 is not success for unresolved expired records; returned metrics and logs are aggregate",async()=>{
 const f=fixtures(),r=record(id,data,payload,now-24*60*60*1000);await accept(r,f.d);
 const env={VERCEL_ENV:"production",SHOWME_COMPASS_INTAKE_ENABLED:"true",SHOWME_COMPASS_INTAKE_URL:INTAKE,SHOWME_COMPASS_SOURCE_TOKEN:"fixture-source",SHOWME_COMPASS_BLOB_TOKEN:"fixture-blob",SHOWME_COMPASS_RETRY_SECRET:"x".repeat(32)};
 const logs:Record<string,unknown>[]=[];let checkpointed=false;
 const response=await runRetryRequest(new Request("https://example.invalid/api/inquiry-retry",{headers:{authorization:"Bearer "+"x".repeat(32)}}),{
  env,sourceLabel:"showmeelectrical.com/contact",forceMock:false,apiKey:"fixture",now:f.d.now,
  openStore:()=>({store:f.d.store,async cursor(){return undefined;},async checkpoint(){checkpointed=true;}}),
  providerFor:()=>f.d.provider,mirrorFor:()=>f.d.mirror,logSummary:s=>logs.push(s),
 });
 assert.equal(response.status,200);const summary=await response.json();
 assert.equal(summary.attention,1);assert.equal(summary.expiredCrmUnverified,1);assert.equal(summary.oldestPendingAgeSeconds,86400);
 assert.equal(summary.pending,0);assert.equal(summary.complete,0);assert.equal(logs.length,1);assert(checkpointed);
 assert.equal(f.sends,0);assert.equal(f.mirrors,0);
 assert(!JSON.stringify(summary).includes(r.id));assert(!JSON.stringify(logs).includes(r.data.email));
});

test("fresh identity is random, signed, source-bound and payload-bound; no legacy-shaped or expired token",()=>{
 const secret="a".repeat(32), token=issueFreshIdentity(data,secret,now), fresh=verifyFreshIdentity(token,data,secret,now);
 assert.match(fresh!,/^v2-[a-f0-9-]{36}$/);
 assert.notEqual(fresh,verifyFreshIdentity(issueFreshIdentity(data,secret,now),data,secret,now));
 assert.equal(verifyFreshIdentity(token,{...data,details:"changed"},secret,now),null);
 assert.equal(verifyFreshIdentity(token,data,"b".repeat(32),now),null);
 assert.equal(verifyFreshIdentity(token+"x",data,secret,now),null);
 assert.equal(verifyFreshIdentity(id,data,secret,now),null);
 assert.equal(verifyFreshIdentity(token,data,secret,now+8*24*60*60*1000),null);
});
test("fresh dual outage then CRM restore after cutoff captures exact inquiry once, no email resend",async()=>{
 const fresh=verifyFreshIdentity(issueFreshIdentity(data,"a".repeat(32),now),data,"a".repeat(32),now)!;
 const f=fixtures(fresh),r=record(fresh,data,payload,now);
 f.setMode("offline");f.setCRM(true);
 assert.equal((await accept(r,f.d)).complete,false);assert.equal(f.sends,1);assert.equal(f.mirrors,1);
 f.advance(25);f.setCRM(false);
 const first=await retryPage(f.d);
 assert.equal(first.attention,1);assert.equal(first.expiredEmailCrmCaptured,1);assert.equal(first.crmCapturedEmailPending,1);assert.equal(first.expiredCrmUnverified,0);
 assert.equal(f.sends,1);assert.equal(f.mirrors,2);assert.equal(f.crmRows.size,1);
 assert.equal((await accept(r,f.d)).crmId,crmId);assert.equal(f.mirrors,2);assert.equal(f.sends,1);
 assert.equal((await accept(record(fresh,{...data,details:"changed"},payload,now),f.d)).conflict,"submission_changed");
 assert.equal(f.crmRows.get(fresh),r.fingerprint);
});
test("fresh email outage captures CRM, then status upgrades on same ID and completes",async()=>{
 const fresh=verifyFreshIdentity(issueFreshIdentity(data,"a".repeat(32),now),data,"a".repeat(32),now)!;
 const f=fixtures(fresh),r=record(fresh,data,payload,now);f.setMode("fail");
 const captured=await accept(r,f.d);assert.equal(captured.crmId,crmId);assert.equal(captured.emailId,undefined);
 assert.equal(f.crmRows.size,1);assert.equal(f.mirrors,1);f.setMode("ok");
 assert.equal((await retryPage(f.d)).complete,1);assert.equal(f.crmRows.size,1);assert.equal(f.mirrors,2);
 assert.equal((await accept(r,f.d)).emailId,"receipt");assert.equal(f.distinctSends,1);
});
test("legacy keys remain disjoint and never gain fresh CRM-only permission",async()=>{
 const fresh=verifyFreshIdentity(issueFreshIdentity(data,"a".repeat(32),now),data,"a".repeat(32),now)!;
 const legacy=fresh.slice(3),f=fixtures(legacy);f.setMode("offline");
 assert.equal((await accept(record(legacy,data,payload,now),f.d)).crmId,undefined);assert.equal(f.mirrors,0);
});

test("fresh CRM mirror uses reserved submission namespace and never invents accepted status or consent",async()=>{
 const secret="a".repeat(32),fresh=verifyFreshIdentity(issueFreshIdentity(data,secret,now),data,secret,now)!;
 const fake=async (_url:RequestInfo|URL,init?:RequestInit)=>{
   const input=JSON.parse(init!.body as string);
   assert.equal(input.submission_id,fresh);assert.equal(input.email_status,"not_reported");assert.equal(input.email_provider_id,null);
   assert.equal(new Headers(init?.headers).get("x-compass-source"),SOURCE);
   assert(!("client_id" in input));assert(!("sms_consent" in input));
   return Response.json({ok:true,inquiry_id:crmId,duplicate:false});
 };
 assert.equal(await crmMirror("fixture",fake)(record(fresh,data,payload,now),"not_reported"),crmId);
});
