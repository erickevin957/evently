import { getAndClearVisitorAction } from "@/lib/action-store";
import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const visitorId = request.nextUrl.searchParams.get("visitorId");

  if (!visitorId) {
    return NextResponse.json(
      { error: "visitorId query parameter is required" },
      { status: 400 },
    );
  }

  // Get and clear action so it only triggers once
  const payload = await getAndClearVisitorAction(visitorId);

  return NextResponse.json({
    visitorId,
    action: payload?.action ?? null,
    data: payload?.data ?? null,
  });
}

