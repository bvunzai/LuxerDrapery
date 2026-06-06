"use client";

import { useApp } from "@/contexts/AppContext";
import { fmt } from "@/lib/utils";

export default function PreviewModal() {
  const { preview, closePreview, invoices, quotations, getCustomer } = useApp();

  if (!preview) return null;

  const isInv = preview.type === "invoice";
  const doc = isInv
    ? invoices.find((x) => x.id === preview.id)
    : quotations.find((x) => x.id === preview.id);

  if (!doc) return null;

  const c = getCustomer(doc.custId);

  const overlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closePreview();
  };

  return (
    <div className="modal-overlay open" onClick={overlayClick}>
      <div className="modal">
        <h2>
          {isInv ? "📄 Invoice" : "📋 Quotation"} — {doc.id}
        </h2>
        <div className="preview-section">
          <div className="preview-row">
            <span>Customer</span>
            <span>{c?.name || "—"}</span>
          </div>
          <div className="preview-row">
            <span>Cell</span>
            <span>{c?.cell || "—"}</span>
          </div>
          <div className="preview-row">
            <span>Email</span>
            <span>{c?.email || "—"}</span>
          </div>
          <div className="preview-row">
            <span>Address</span>
            <span>{c?.address || "—"}</span>
          </div>
        </div>
        <div className="preview-section">
          <div className="preview-row">
            <span>Description</span>
            <span>{doc.desc}</span>
          </div>
          {isInv ? (
            <div className="preview-row">
              <span>Invoice Date</span>
              <span>{fmt("date" in doc ? doc.date : undefined)}</span>
            </div>
          ) : (
            <div className="preview-row">
              <span>Valid Until</span>
              <span>{fmt("validUntil" in doc ? doc.validUntil : undefined)}</span>
            </div>
          )}
          <div className="preview-row">
            <span>Status</span>
            <span>
              <span className={`badge badge-${doc.status}`}>{doc.status}</span>
            </span>
          </div>
        </div>
        <div className="preview-total">
          <span>Total Amount</span>
          <strong>${doc.amount.toLocaleString()}</strong>
        </div>
        <div className="modal-btns">
          <button type="button" className="btn-cancel" onClick={closePreview}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
