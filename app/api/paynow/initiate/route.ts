import { NextRequest, NextResponse } from "next/server";
import { getPaynow, normalizePhone } from "@/lib/paynow";

export const runtime = "nodejs";

interface LineItem {
  name: string;
  price: number;
  qty: number;
}

interface InitiateBody {
  phone: string;
  method: "ecocash" | "onemoney";
  email?: string;
  items: LineItem[];
}

export async function POST(req: NextRequest) {
  let body: InitiateBody;
  try {
    body = (await req.json()) as InitiateBody;
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const { phone, method, email, items } = body;

  if (!phone || !method || !Array.isArray(items) || items.length === 0) {
    return NextResponse.json({ success: false, error: "Missing payment details." }, { status: 400 });
  }
  if (method !== "ecocash" && method !== "onemoney") {
    return NextResponse.json({ success: false, error: "Unsupported mobile money method." }, { status: 400 });
  }

  const localPhone = normalizePhone(phone);
  if (!/^07\d{8}$/.test(localPhone)) {
    return NextResponse.json(
      { success: false, error: "Enter a valid Zimbabwean mobile number, e.g. 0771234567." },
      { status: 400 }
    );
  }

  const total = items.reduce((sum, it) => sum + Number(it.price) * Number(it.qty), 0);
  if (!(total > 0)) {
    return NextResponse.json({ success: false, error: "Cart total must be greater than zero." }, { status: 400 });
  }

  // Unique order reference: LDD-XXXXXX
  const reference = `LDD-${Math.floor(100000 + Math.random() * 900000)}`;
  // PayNow requires an email; fall back to a store address when the tab omits it.
  const authEmail = email || "orders@luxerdrapery.co.zw";

  try {
    const paynow = getPaynow();
    const payment = paynow.createPayment(reference, authEmail);
    for (const it of items) {
      payment.add(it.name, Number(it.price) * Number(it.qty));
    }

    const response = await paynow.sendMobile(payment, localPhone, method);

    if (!response.success) {
      return NextResponse.json(
        { success: false, error: response.error || "PayNow rejected the transaction." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      success: true,
      reference,
      pollUrl: response.pollUrl,
      instructions: response.instructions ?? "",
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error initiating payment.";
    // Configuration errors are the store owner's problem, not the customer's — 500.
    return NextResponse.json({ success: false, error: message }, { status: 500 });
  }
}
