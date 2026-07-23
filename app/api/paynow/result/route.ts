import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * Server-to-server callback that PayNow POSTs to after a transaction updates.
 * PayNow sends an application/x-www-form-urlencoded body with a `hash` field.
 *
 * This is where you would verify the hash and persist the order (mark it paid,
 * decrement stock, email a receipt, etc.). We don't have a database in this
 * starter, so we just acknowledge the callback with 200 so PayNow stops retrying.
 * The customer-facing confirmation is driven by /api/paynow/status polling.
 */
export async function POST(req: NextRequest) {
  try {
    const form = await req.formData();
    const status = String(form.get("status") || "").toLowerCase();
    const reference = String(form.get("reference") || "");
    // TODO: verify `form.get("hash")` against your integration key, then
    // update your order store keyed by `reference`.
    console.log(`[paynow result] ${reference} -> ${status}`);
  } catch {
    // Ignore malformed callbacks; still return 200 below.
  }
  return NextResponse.json({ received: true });
}
