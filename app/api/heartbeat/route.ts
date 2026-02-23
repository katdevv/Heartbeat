import { NextResponse } from "next/server";
import { getMockHeartbeat } from "@/lib/mockData";

export async function GET() {
  await new Promise((r) => setTimeout(r, 400));
  return NextResponse.json(getMockHeartbeat(), {
    headers: { "Cache-Control": "public, max-age=30" },
  });
}
