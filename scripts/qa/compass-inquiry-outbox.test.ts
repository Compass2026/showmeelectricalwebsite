import assert from "node:assert/strict";
import {test} from "node:test";
import {accept,config,crmMirror,record,retryPage,secretMatches,INTAKE,SOURCE,PENDING,type Store,type RecordV1,type Mirror} from "../../lib/compass-inquiry-outbox";
import type {EmailProvider, EmailPayload} from "../../lib/email-provider";
const id="12345678-1234-4234-8123-123456789abc";
const crmId="aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";
const data={name:"Synthetic QA",email:"qa@example.invalid",phone:"",service:"",details:"Fixture only"};
const payload:EmailPayload={from:"test@example.invalid",to:["test@example.invalid"],subject:"Fixture",html:"<p>Fixture</p>",text:"Fixture"};
const now=Date.parse("2026-12-29T01:00:00Z");
function fixtures(){
  const m=new Map<string,unknown>();
  const store:Store={
    async read<T>(key:string){return (m.get(key)??null) as T|null;},
    async create(key,value){if(m.has(key))return false;m.set(key,structuredClone(value));return true;},
    async remove(key){m.delete(key);},
    async list(){return {keys:[...m.keys()].filter(k=>k.startsWith(PENDING))};},
  };
  let sends=0,mirrors=0,mode="ok",crmDown=false;
  const sentKeys=new Set<string>();
  const provider:EmailProvider={kind:"mock",async send(_p,o){
    sends++; assert.equal(o?.idempotencyKey,"inquiry/"+id);
    if(mode==="conflict")return {data:null,error:{name:"invalid_idempotent_request",message:"changed idempotency key"}};
    if(mode==="fail")return {data:null,error:{name:"error",message:"fixture"},};
    sentKeys.add(o!.idempotencyKey!);
    return {data:{id:"receipt"},error:null};
  }};
  const mirror:Mirror=async (_r,status,emailId)=>{mirrors++; if(crmDown)throw new Error("offline"); assert.equal(emailId,status==="accepted"?"receipt":undefined);return crmId;};
  return {m,d:{store,provider,mirror,now:()=>now},get sends(){return sends},get mirrors(){return mirrors},get distinctSends(){return sentKeys.size},
    setMode(v:string){mode=v;},setCRM(v:boolean){crmDown=v;}};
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
test("email failure mirrors failed status and later advances acceptance with same id",async()=>{
 const f=fixtures();f.setMode("fail");assert.equal((await accept(record(id,data,payload,now),f.d)).complete,false);
 assert.equal(f.mirrors,1);f.setMode("ok");
 assert.equal((await retryPage(f.d)).complete,1);assert.equal(f.mirrors,2);assert.equal(f.distinctSends,1);
});
test("provider changed-key conflict is never mirrored, and retained for review",async()=>{
 const f=fixtures();f.setMode("conflict");
 assert.equal((await accept(record(id,data,payload,now),f.d)).conflict,"submission_changed");
 assert.equal(f.mirrors,0);assert.equal((await retryPage(f.d)).attention,1);assert.equal(f.sends,1);
});
test("ambiguous expired email never resends; retains attention",async()=>{
 const f=fixtures();const r=record(id,data,payload,now-24*60*60*1000);
 assert.equal((await accept(r,f.d)).attention,true);assert.equal(f.sends,0);assert.equal(f.mirrors,0);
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
