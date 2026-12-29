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
