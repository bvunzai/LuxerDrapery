import { Paynow } from "paynow";

/**
 * Build a configured Paynow client from environment variables.
 * Throws a clear error if credentials are missing so the API route can
 * respond with a helpful message instead of a cryptic SDK failure.
 */
export function getPaynow(): Paynow {
  const id = process.env.PAYNOW_INTEGRATION_ID;
  const key = process.env.PAYNOW_INTEGRATION_KEY;

  if (!id || !key || id === "0000000") {
    throw new Error(
      "PayNow is not configured. Set PAYNOW_INTEGRATION_ID and PAYNOW_INTEGRATION_KEY in .env.local."
    );
  }

  const base = process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000";
  const paynow = new Paynow(id, key);
  // result URL: server-to-server status callback; return URL: where the user lands.
  paynow.resultUrl = `${base}/api/paynow/result`;
  paynow.returnUrl = `${base}/?payment=return`;
  return paynow;
}

/**
 * Normalise a Zimbabwean mobile number to the local 07XXXXXXXX form that
 * PayNow's mobile express checkout expects.
 */
export function normalizePhone(raw: string): string {
  let p = raw.replace(/[^\d+]/g, "");
  if (p.startsWith("+263")) p = "0" + p.slice(4);
  else if (p.startsWith("263")) p = "0" + p.slice(3);
  return p;
}
