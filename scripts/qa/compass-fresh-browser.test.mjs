// Synthetic UI-only browser regression. The local build selects fresh route;
// every request to it is intercepted, so no store, CRM or real provider calls.
import assert from "node:assert/strict";
import {launchChromium} from "./browser-launch.mjs";
const base=process.argv[2]??"http://127.0.0.1:42617";
assert(["localhost","127.0.0.1"].includes(new URL(base).hostname),"local fixture only");
const b=await launchChromium({headless:true});
try {
 const page=await b.newPage();
 const calls=[];let issued=0,failIssue=true,failSend=false,legacyCalls=0;
 await page.route("**/api/inquiry",route=>{legacyCalls++;return route.abort();});
 await page.route("**/api/inquiry-v2**",async route=>{
   const data=route.request().postDataJSON();calls.push(data);
   if(data.phase==="issue"){
     if(failIssue){failIssue=false;return route.abort("failed");}
     return route.fulfill({json:{ok:true,token:"synthetic-token-"+(++issued)}});
   }
   if(failSend){failSend=false;return route.abort("failed");}
   return route.fulfill({json:{ok:true,delivery:"crm"}});
 });
 await page.goto(base+"/contact",{waitUntil:"load"});
 const submit=page.locator("form button[type=submit]");
 await page.waitForFunction(()=>!document.querySelector("form button[type=submit]")?.disabled);
 assert.equal(await page.locator("form").getAttribute("action"),"/api/inquiry-v2");
 const fill=async details=>{await page.fill("input[name=name]","Synthetic Browser");await page.fill("input[name=email]","qa@example.invalid");await page.fill("textarea[name=details]",details);};
 const failure=()=>page.locator("[role=alert]").filter({hasText:/couldn.t/i}).first().waitFor({timeout:15000});
 await fill("Fixture A");await submit.click();await failure();assert.equal(calls.length,1);assert.equal(calls[0].phase,"issue");
 failSend=true;await submit.click();await failure();
 assert.equal(calls.length,3);assert.equal(calls[2].token,"synthetic-token-1");
 assert.equal(await page.inputValue("textarea[name=details]"),"Fixture A");
 await submit.click();await page.waitForSelector("[role=status]");
 assert.equal(calls.length,4);assert.equal(calls[3].token,"synthetic-token-1");
 await page.getByRole("button",{name:/another/i}).click();
 await fill("Fixture B");failSend=true;await submit.click();await failure();
 const prior=calls.at(-1).token;
 await page.fill("textarea[name=details]","Fixture B edited");await submit.click();await page.waitForSelector("[role=status]");
 assert.notEqual(calls.at(-1).token,prior);
 await page.getByRole("button",{name:/another/i}).click();await fill("Fixture C");
 const before=calls.length;
 await page.evaluate(()=>{const button=document.querySelector("form button[type=submit]");button.click();button.click();});
 await page.waitForSelector("[role=status]");assert.equal(calls.length,before+2);
 assert.equal(legacyCalls,0);assert(calls.every(x=>!("submissionId" in x)));
 console.log("Fresh browser: lost issue harmless, lost submit retains token, edited message gets new token, double-click single issue+submit, CRM-only response accepted, no legacy fallback.");
}finally{await b.close();}
