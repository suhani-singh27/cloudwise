import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    application: "CloudWise",
    timestamp: new Date().toISOString(),
  });
}
