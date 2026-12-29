// Exercise the existing route through synthetic NextRequest objects. Force preview
// mock delivery regardless of inherited environment; no live keys or network calls.
import assert from "node:assert/strict";
import {NextRequest} from "next/server.js";
for(const key of ["RESEND_API_KEY","SHOWME_COMPASS_SOURCE_TOKEN","SHOWME_COMPASS_BLOB_TOKEN","SHOWME_COMPASS_RETRY_SECRET","INQUIRY_MOCK_PROVIDER_URL"])delete process.env[key];
process.env.VERCEL_ENV="preview";
process.env.INQUIRY_DELIVERY="mock";
process.env.SHOWME_COMPASS_INTAKE_ENABLED="true";
const im=await import("../../app/api/inquiry/route.ts");
const retry=await import("../../app/api/inquiry-retry/route.ts");
const post=im.POST??im.default.POST, get=retry.GET??retry.default.GET;
const data={name:"Synthetic QA",email:"qa@example.invalid",details:"Fixture only; no real lead",submissionId:"8465dc61-dafc-42c3-aea4-990a422bb38a"};
const mk=(body)=>new NextRequest("http://localhost/api/inquiry",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
const a=await post(mk(data)), b=await post(mk(data)), c=await post(mk({...data,details:"Changed fixture"}));
const r=await get(new NextRequest("http://localhost/api/inquiry-retry"));
const aa=await a.json(),bb=await b.json(),cc=await c.json();
assert.equal(a.status,200);assert.equal(aa.delivery,"mock");assert.equal(bb.id,aa.id);assert.equal(c.status,409);assert.equal(cc.code,"submission_changed");assert.equal(r.status,404);
console.log("Route-level synthetic request: existing mock success, unchanged retry same id, changed payload 409, preview retry endpoint disabled.");

// Exercise the exact handler used by /api/inquiry-v2 with injected in-memory
// store and provider/CRM doubles. No external calls or live environment.
const freshRoute=await import("../../app/api/inquiry-v2/route.ts");
const freshPost=freshRoute.POST??freshRoute.default.POST;
const h=await import("../../lib/inquiry-route.ts");
const handle=h.handleInquiry??h.default.handleInquiry;
assert.equal((await freshPost(new NextRequest("http://localhost/api/inquiry-v2",{method:"POST",body:"{}"}))).status,404);
const env={VERCEL_ENV:"production",SHOWME_COMPASS_FRESH_IDENTITY_ENABLED:"true",SHOWME_COMPASS_INTAKE_ENABLED:"true",SHOWME_COMPASS_INTAKE_URL:"https://iokcopiyzajigvhwexhe.supabase.co/functions/v1/inquiry-intake",SHOWME_COMPASS_SOURCE_TOKEN:"fixture",SHOWME_COMPASS_BLOB_TOKEN:"fixture",SHOWME_COMPASS_RETRY_SECRET:"s".repeat(32)};
const map=new Map(),rows=new Map();let opens=0,mirrors=0,providers=0;
const store={read:async key=>map.get(key)??null,create:async(key,v)=>{if(map.has(key))return false;map.set(key,structuredClone(v));return true},remove:async key=>map.delete(key),list:async()=>({keys:[...map.keys()].filter(k=>k.includes("/pending/"))})};
const deps={env,openStore:token=>{assert.equal(token,"fixture");opens++;return store;},mirrorFor:token=>{assert.equal(token,"fixture");return async(r,status,emailId)=>{assert.match(r.id,/^v2-[0-9a-f-]{36}$/);assert.equal(status,"not_reported");assert.equal(emailId,undefined);mirrors++;rows.set(r.id,r.fingerprint);return "aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa";}},providerFor:()=>{providers++;throw new Error("no real provider");}};
const req=(phase,body,origin="http://localhost")=>new NextRequest("http://localhost/api/inquiry-v2"+(phase==="issue"?"?phase=issue":""),{method:"POST",headers:{"content-type":"application/json","origin":origin,"host":"localhost","x-forwarded-for":"203.0.113.10"},body:JSON.stringify({...body,phase})});
const issued=await handle(req("issue",data),true,deps);
assert.equal(issued.status,200);const {token}=await issued.json();assert.equal(typeof token,"string");assert.equal(opens,0);assert.equal(mirrors,0);assert.equal(providers,0);
assert.equal((await handle(req("submit",{...data,token:token+"x"}),true,deps)).status,400);
assert.equal((await handle(req("submit",{...data,token,details:"Changed"}),true,deps)).status,400);
assert.equal(opens,0);
const captured=await handle(req("submit",{...data,token}),true,deps);
assert.equal(captured.status,200);assert.deepEqual(await captured.json(),{ok:true,delivery:"crm"});
assert.equal(rows.size,1);assert.equal(mirrors,1);assert.equal(providers,0);
assert.deepEqual(await (await handle(req("submit",{...data,token}),true,deps)).json(),{ok:true,delivery:"crm"});
assert.equal(rows.size,1);assert.equal(mirrors,1);
const recipientChange=await handle(req("submit",{...data,token}),true,{...deps,env:{...env,INQUIRY_RECIPIENT:"changed@example.invalid"}});
assert.equal(recipientChange.status,409);assert.equal(mirrors,1);assert.equal(rows.size,1);
assert.equal((await handle(req("issue",data,"https://elsewhere.invalid"),true,deps)).status,403);
assert.equal((await handle(req("submit",{...data,token}),true,{...deps,env:{...env,SHOWME_COMPASS_FRESH_IDENTITY_ENABLED:"false"}})).status,404);
console.log("Fresh route handler: issuance no effects, forged/changed token rejected before store, CRM-only accepted and replay deduped without provider key, wrong origin and disabling fail closed.");
