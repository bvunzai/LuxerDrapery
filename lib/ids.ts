import { getNextSequence } from "@/lib/models/Counter";
import { pad } from "@/lib/utils";

export async function nextCustomerId(): Promise<string> {
  const seq = await getNextSequence("customer");
  return `C${pad(seq, 3)}`;
}

export async function nextInvoiceId(): Promise<string> {
  const seq = await getNextSequence("invoice");
  return `INV-${pad(seq, 3)}`;
}

export async function nextQuotationId(): Promise<string> {
  const seq = await getNextSequence("quotation");
  return `QUO-${pad(seq, 3)}`;
}
