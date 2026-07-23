// Minimal type declarations for the official `paynow` Node SDK.
// The published package has no bundled types, so we declare the pieces we use.
declare module "paynow" {
  export class Payment {
    reference: string;
    authEmail: string;
    add(name: string, amount: number): Payment;
  }

  export interface InitResponse {
    success: boolean;
    hasRedirect: boolean;
    /** URL Paynow polls for transaction status. */
    pollUrl: string;
    /** Instructions shown to the customer to complete the mobile push. */
    instructions?: string;
    /** Present when success is false. */
    error?: string;
  }

  export interface StatusResponse {
    reference: string;
    amount: number;
    /** e.g. "paid", "awaiting delivery", "cancelled", "sent", "created". */
    status: string;
    paid(): boolean;
  }

  export class Paynow {
    constructor(integrationId: string, integrationKey: string, resultUrl?: string, returnUrl?: string);
    resultUrl: string;
    returnUrl: string;
    createPayment(reference: string, authEmail?: string): Payment;
    /** Card / web redirect flow. */
    send(payment: Payment): Promise<InitResponse>;
    /** Mobile money (EcoCash / OneMoney) express checkout — triggers a USSD push. */
    sendMobile(payment: Payment, phone: string, method: "ecocash" | "onemoney"): Promise<InitResponse>;
    pollTransaction(pollUrl: string): Promise<StatusResponse>;
  }
}
