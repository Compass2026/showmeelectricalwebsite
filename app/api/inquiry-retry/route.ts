import { NextRequest } from "next/server";
import { inquiryConfig } from "@/config/inquiry.config";
import { resendProvider } from "@/lib/email-provider";
import { crmMirror, runRetryRequest } from "@/lib/compass-inquiry-outbox";
import { privateStore } from "@/lib/compass-inquiry-store";
export const runtime="nodejs";
export const maxDuration=60;
export const dynamic="force-dynamic";
export async function GET(request:NextRequest) {
  // Missing email configuration is not permission to send. The handler simply
  // drains already-proven receipts and flags the independent provider gap.
  return runRetryRequest(request,{
    env:process.env,sourceLabel:String(inquiryConfig.sourceLabel),forceMock:!!inquiryConfig.forceMock,
    apiKey:process.env[inquiryConfig.env.apiKey],openStore:privateStore,providerFor:resendProvider,mirrorFor:crmMirror,
    log:(code,id)=>console.error("[compass-outbox]",code,id),
    // A 200 only means this bounded page was scanned. Monitor attention,
    // unresolved age (including attention records), and missing heartbeats.
    logSummary:summary=>console.error("[compass-outbox] retry_page",summary),
  });
}
