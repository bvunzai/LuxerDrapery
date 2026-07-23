"use client";

import { useEffect, useRef, useState } from "react";
import { useCart } from "./CartProvider";

type Tab = "eco" | "pn";
type Stage = "form" | "processing" | "success" | "failed";

const POLL_INTERVAL_MS = 5000;
const MAX_POLLS = 24; // ~2 minutes

export default function PaymentModal() {
  const { cart, total, paymentOpen, closePayment, clearCart } = useCart();

  const [tab, setTab] = useState<Tab>("eco");
  const [stage, setStage] = useState<Stage>("form");
  const [error, setError] = useState("");
  const [processingMsg, setProcessingMsg] = useState("");
  const [instructions, setInstructions] = useState("");
  const [reference, setReference] = useState("");

  // EcoCash tab fields
  const [ecoPhone, setEcoPhone] = useState("");
  const [ecoName, setEcoName] = useState("");

  // PayNow tab fields
  const [pnMethod, setPnMethod] = useState<"ecocash" | "onemoney">("ecocash");
  const [pnPhone, setPnPhone] = useState("");
  const [pnEmail, setPnEmail] = useState("");

  const pollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Reset to a clean form whenever the modal is (re)opened.
  useEffect(() => {
    if (paymentOpen) {
      setStage("form");
      setError("");
      setInstructions("");
    }
  }, [paymentOpen]);

  // Clean up any pending poll on unmount / close.
  useEffect(() => {
    return () => {
      if (pollTimer.current) clearTimeout(pollTimer.current);
    };
  }, []);

  if (!paymentOpen) return null;

  function stopPolling() {
    if (pollTimer.current) {
      clearTimeout(pollTimer.current);
      pollTimer.current = null;
    }
  }

  async function pollStatus(pollUrl: string, ref: string, attempt: number) {
    try {
      const res = await fetch(`/api/paynow/status?pollUrl=${encodeURIComponent(pollUrl)}`);
      const data = await res.json();
      if (data.paid) {
        stopPolling();
        setReference(ref);
        setStage("success");
        clearCart();
        return;
      }
      if (data.status === "cancelled" || data.status === "failed" || data.status === "disputed") {
        stopPolling();
        setError("The payment was cancelled or declined. Please try again.");
        setStage("failed");
        return;
      }
    } catch {
      // transient network error — keep polling
    }
    if (attempt >= MAX_POLLS) {
      stopPolling();
      setError(
        "We did not receive confirmation in time. If you approved the prompt, your order will still be processed — please contact us on WhatsApp with your reference."
      );
      setReference(ref);
      setStage("failed");
      return;
    }
    pollTimer.current = setTimeout(() => pollStatus(pollUrl, ref, attempt + 1), POLL_INTERVAL_MS);
  }

  async function processPayment() {
    let phone = "";
    let method: "ecocash" | "onemoney" = "ecocash";
    let email = "";

    if (tab === "eco") {
      phone = ecoPhone.trim();
      method = "ecocash";
      if (!phone || !ecoName.trim()) {
        setError("Please enter your EcoCash number and account name.");
        return;
      }
    } else {
      phone = pnPhone.trim();
      method = pnMethod;
      email = pnEmail.trim();
      if (!phone || !email) {
        setError("Please enter your mobile number and email address.");
        return;
      }
    }

    setError("");
    setStage("processing");
    setProcessingMsg(
      method === "ecocash"
        ? `Sending EcoCash USSD push to ${phone}...`
        : `Initiating ${method === "onemoney" ? "OneMoney" : "PayNow"} request to ${phone}...`
    );

    try {
      const res = await fetch("/api/paynow/initiate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          phone,
          method,
          email: email || undefined,
          items: cart.map((c) => ({ name: c.name, price: c.price, qty: c.qty })),
        }),
      });
      const data = await res.json();

      if (!res.ok || !data.success) {
        setError(data.error || "We could not start the payment. Please check your details and try again.");
        setStage("failed");
        return;
      }

      if (data.instructions) setInstructions(data.instructions);
      setProcessingMsg("Approve the prompt on your phone to complete payment...");
      pollStatus(data.pollUrl, data.reference, 0);
    } catch {
      setError("Network error. Please check your connection and try again.");
      setStage("failed");
    }
  }

  function handleClose() {
    stopPolling();
    closePayment();
  }

  return (
    <div className="modal-overlay open">
      <div className="modal">
        <div className="modal-header">
          <h3>Secure Payment</h3>
          <button className="modal-close" onClick={handleClose}>
            ×
          </button>
        </div>
        <div className="modal-body">
          {stage === "form" && (
            <div>
              <div className="pay-amount">
                <span>Order Total</span>
                <strong>${total.toFixed(2)}</strong>
              </div>
              <div className="pay-tabs">
                <button
                  className={`pay-tab${tab === "eco" ? " active" : ""}`}
                  onClick={() => setTab("eco")}
                >
                  EcoCash
                </button>
                <button
                  className={`pay-tab${tab === "pn" ? " active" : ""}`}
                  onClick={() => setTab("pn")}
                >
                  PayNow
                </button>
              </div>

              {error && <div className="pay-error">{error}</div>}

              {tab === "eco" && (
                <div className="pay-panel active">
                  <div className="pay-logo eco-logo">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="14" fill="#2e7d32" />
                      <text x="14" y="19" textAnchor="middle" fill="#fff" fontSize="11" fontFamily="Arial" fontWeight="700">
                        ECO
                      </text>
                    </svg>
                    <div>
                      <div className="pay-logo-text eco-color">EcoCash</div>
                      <div style={{ fontSize: 11, fontFamily: "Arial,sans-serif", color: "#8b5e34" }}>
                        Mobile Money Payment
                      </div>
                    </div>
                  </div>
                  <div className="pay-notice">
                    You will receive a USSD push prompt on your phone to confirm payment.
                  </div>
                  <div className="form-group">
                    <label>EcoCash Number</label>
                    <input
                      type="tel"
                      placeholder="07X XXX XXXX"
                      maxLength={12}
                      value={ecoPhone}
                      onChange={(e) => setEcoPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Account Name</label>
                    <input
                      type="text"
                      placeholder="Full name on account"
                      value={ecoName}
                      onChange={(e) => setEcoName(e.target.value)}
                    />
                  </div>
                  <button className="pay-btn eco-btn" onClick={processPayment}>
                    Pay via EcoCash
                  </button>
                </div>
              )}

              {tab === "pn" && (
                <div className="pay-panel active">
                  <div className="pn-logo">
                    <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                      <circle cx="14" cy="14" r="14" fill="#1565c0" />
                      <text x="14" y="19" textAnchor="middle" fill="#fff" fontSize="10" fontFamily="Arial" fontWeight="700">
                        PN
                      </text>
                    </svg>
                    <div>
                      <div className="pay-logo-text pn-color">PayNow</div>
                      <div style={{ fontSize: 11, fontFamily: "Arial,sans-serif", color: "#8b5e34" }}>
                        Zimbabwe&apos;s Payment Gateway
                      </div>
                    </div>
                  </div>
                  <div className="pay-notice">
                    Select your mobile wallet below and enter your number to receive a payment prompt.
                  </div>
                  <div className="form-group">
                    <label>Payment Method</label>
                    <select value={pnMethod} onChange={(e) => setPnMethod(e.target.value as "ecocash" | "onemoney")}>
                      <option value="ecocash">EcoCash</option>
                      <option value="onemoney">OneMoney</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Mobile Number</label>
                    <input
                      type="tel"
                      placeholder="07X XXX XXXX"
                      maxLength={12}
                      value={pnPhone}
                      onChange={(e) => setPnPhone(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input
                      type="email"
                      placeholder="you@example.com"
                      value={pnEmail}
                      onChange={(e) => setPnEmail(e.target.value)}
                    />
                  </div>
                  <button className="pay-btn pn-btn" onClick={processPayment}>
                    Pay via PayNow
                  </button>
                </div>
              )}
            </div>
          )}

          {stage === "processing" && (
            <div className="processing show">
              <div className="spinner" />
              <p>{processingMsg}</p>
              {instructions && <div className="pay-instructions">{instructions}</div>}
            </div>
          )}

          {stage === "success" && (
            <div className="success-box show">
              <div className="success-icon">✔️</div>
              <h4>Payment Successful!</h4>
              <p>Thank you for your order. Your reference number is:</p>
              <div className="success-ref">{reference}</div>
              <p>A confirmation has been sent to your mobile. We will contact you shortly to arrange delivery.</p>
              <button className="pay-btn pn-btn" style={{ marginTop: 20 }} onClick={handleClose}>
                Done
              </button>
            </div>
          )}

          {stage === "failed" && (
            <div className="success-box show">
              <div className="fail-icon">⚠️</div>
              <h4>Payment Not Completed</h4>
              <p>{error}</p>
              {reference && <div className="success-ref">{reference}</div>}
              <button
                className="pay-btn pn-btn"
                style={{ marginTop: 20 }}
                onClick={() => {
                  setError("");
                  setStage("form");
                }}
              >
                Try Again
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
