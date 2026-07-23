import { NextRequest, NextResponse } from "next/server";
import { getPaynow } from "@/lib/paynow";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const pollUrl = req.nextUrl.searchParams.get("pollUrl");
  if (!pollUrl) {
    return NextResponse.json({ error: "Missing pollUrl." }, { status: 400 });
  }

  // Only allow polling PayNow's own domain — never an attacker-supplied URL.
  try {
    const host = new URL(pollUrl).hostname;
    if (!host.endsWith("paynow.co.zw")) {
      return NextResponse.json({ error: "Invalid poll URL." }, { status: 400 });
    }
  } catch {
    return NextResponse.json({ error: "Invalid poll URL." }, { status: 400 });
  }

  try {
    const paynow = getPaynow();
    const status = await paynow.pollTransaction(pollUrl);
    return NextResponse.json({
      status: (status.status || "").toLowerCase(),
      paid: status.paid(),
      reference: status.reference,
      amount: status.amount,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unable to check payment status.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
