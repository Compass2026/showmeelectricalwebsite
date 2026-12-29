import type { NextRequest } from "next/server";
import { handleInquiry } from "@/lib/inquiry-route";
export const runtime = "nodejs";
export async function POST(request:NextRequest){return handleInquiry(request,true);}
