import { NextRequest, NextResponse } from "next/server";
import { inquiryConfig } from "@/config/inquiry.config";
import { resendProvider } from "@/lib/email-provider";
import { config, crmMirror, retryPage, secretMatches } from "@/lib/compass-inquiry-outbox";
import { privateStore } from "@/lib/compass-inquiry-store";
export const runtime="nodejs";
export const maxDuration=60;
export const dynamic="force-dynamic";
const reply=(body:object,status=200)=>NextResponse.json(body,{status,headers:{"Cache-Control":"no-store"}});
export async function GET(request:NextRequest) {
  try {
    const c=config(process.env,String(inquiryConfig.sourceLabel));
    if (!c || inquiryConfig.forceMock || !secretMatches(request.headers.get("authorization")??"","Bearer "+c.retrySecret))
      return reply({ok:false},404);
    const apiKey=process.env[inquiryConfig.env.apiKey]?.trim();
    if (!apiKey) return reply({ok:false,error:"provider_unconfigured"},503);
    const box=privateStore(c.blobToken);
    const result=await retryPage({store:box.store,provider:resendProvider(apiKey),mirror:crmMirror(c.token),
      log:(code,id)=>console.error("[compass-outbox]",code,id)},await box.cursor());
    await box.checkpoint(result.cursor);
    return reply({ok:true,complete:result.complete,pending:result.pending,attention:result.attention});
  } catch {
    console.error("[compass-outbox] retry_unavailable");
    return reply({ok:false,error:"retry_unavailable"},503);
  }
}
