"use client";

import { useState, type FormEvent } from "react";
import { useApp } from "@/contexts/AppContext";
import type { Customer, Invoice, InvoiceStatus, Quotation, QuotationStatus } from "@/lib/types";
import { todayISO } from "@/lib/utils";

export default function FormModal() {
  const { modal, closeModal, customers, saveCustomer, saveInvoice, saveQuotation, showToast } =
    useApp();

  if (!modal) return null;

  const overlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) closeModal();
  };

  if (modal.type === "customer") {
    return (
      <CustomerForm
        data={modal.data as Customer | undefined}
        onClose={closeModal}
        onSave={saveCustomer}
        onError={(msg) => showToast(msg, "err")}
        overlayClick={overlayClick}
      />
    );
  }

  if (modal.type === "invoice") {
    return (
      <InvoiceForm
        data={modal.data as Invoice | undefined}
        customers={customers}
        onClose={closeModal}
        onSave={saveInvoice}
        onError={(msg) => showToast(msg, "err")}
        overlayClick={overlayClick}
      />
    );
  }

  return (
    <QuotationForm
      data={modal.data as Quotation | undefined}
      customers={customers}
      onClose={closeModal}
      onSave={saveQuotation}
      onError={(msg) => showToast(msg, "err")}
      overlayClick={overlayClick}
    />
  );
}

function CustomerForm({
  data,
  onClose,
  onSave,
  onError,
  overlayClick,
}: {
  data?: Customer;
  onClose: () => void;
  onSave: AppContextSaveCustomer;
  onError: (msg: string) => void;
  overlayClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const [name, setName] = useState(data?.name ?? "");
  const [cell, setCell] = useState(data?.cell ?? "");
  const [email, setEmail] = useState(data?.email ?? "");
  const [address, setAddress] = useState(data?.address ?? "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !cell.trim()) {
      onError("Name and cell are required");
      return;
    }
    onSave(data?.id ?? null, { name: name.trim(), cell: cell.trim(), email: email.trim(), address: address.trim() });
  };

  return (
    <div className="modal-overlay open" onClick={overlayClick}>
      <form className="modal" onSubmit={submit}>
        <h2>{data ? "Edit" : "Add"} Customer</h2>
        <div className="form-grid">
          <div className="field full">
            <label>Full Name</label>
            <input className="field-inp" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Tendai Moyo" />
          </div>
          <div className="field">
            <label>Cell Number</label>
            <input className="field-inp" value={cell} onChange={(e) => setCell(e.target.value)} placeholder="+263 77 …" />
          </div>
          <div className="field">
            <label>Email</label>
            <input className="field-inp" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@example.com" />
          </div>
          <div className="field full">
            <label>Address</label>
            <textarea className="field-inp" value={address} onChange={(e) => setAddress(e.target.value)} />
          </div>
        </div>
        <div className="modal-btns">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" style={{ width: "auto", padding: "9px 22px" }}>
            {data ? "Update" : "Save"} Customer
          </button>
        </div>
      </form>
    </div>
  );
}

type AppContextSaveCustomer = (
  id: string | null,
  data: { name: string; cell: string; email: string; address: string },
) => void;

function InvoiceForm({
  data,
  customers,
  onClose,
  onSave,
  onError,
  overlayClick,
}: {
  data?: Invoice;
  customers: Customer[];
  onClose: () => void;
  onSave: (id: string | null, data: Omit<Invoice, "id">) => void;
  onError: (msg: string) => void;
  overlayClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const [custId, setCustId] = useState(data?.custId ?? customers[0]?.id ?? "");
  const [desc, setDesc] = useState(data?.desc ?? "");
  const [amount, setAmount] = useState(data?.amount?.toString() ?? "");
  const [status, setStatus] = useState<InvoiceStatus>(data?.status ?? "pending");
  const [date, setDate] = useState(data?.date ?? todayISO());

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount) || 0;
    if (!desc.trim() || !amt) {
      onError("Description and amount required");
      return;
    }
    onSave(data?.id ?? null, { custId, desc: desc.trim(), amount: amt, status, date });
  };

  return (
    <div className="modal-overlay open" onClick={overlayClick}>
      <form className="modal" onSubmit={submit}>
        <h2>{data ? "Edit" : "New"} Invoice</h2>
        <div className="form-grid">
          <div className="field full">
            <label>Customer</label>
            <select className="field-inp" value={custId} onChange={(e) => setCustId(e.target.value)}>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({c.cell})</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label>Description</label>
            <textarea className="field-inp" value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          <div className="field">
            <label>Amount ($)</label>
            <input className="field-inp" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="field">
            <label>Status</label>
            <select className="field-inp" value={status} onChange={(e) => setStatus(e.target.value as InvoiceStatus)}>
              {(["pending", "paid", "overdue", "draft"] as InvoiceStatus[]).map((s) => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Invoice Date</label>
            <input className="field-inp" type="date" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </div>
        <div className="modal-btns">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" style={{ width: "auto", padding: "9px 22px" }}>
            {data ? "Update" : "Save"} Invoice
          </button>
        </div>
      </form>
    </div>
  );
}

function QuotationForm({
  data,
  customers,
  onClose,
  onSave,
  onError,
  overlayClick,
}: {
  data?: Quotation;
  customers: Customer[];
  onClose: () => void;
  onSave: (id: string | null, data: Omit<Quotation, "id">) => void;
  onError: (msg: string) => void;
  overlayClick: (e: React.MouseEvent<HTMLDivElement>) => void;
}) {
  const [custId, setCustId] = useState(data?.custId ?? customers[0]?.id ?? "");
  const [desc, setDesc] = useState(data?.desc ?? "");
  const [amount, setAmount] = useState(data?.amount?.toString() ?? "");
  const [status, setStatus] = useState<QuotationStatus>(data?.status ?? "draft");
  const [validUntil, setValidUntil] = useState(data?.validUntil ?? "");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(amount) || 0;
    if (!desc.trim() || !amt) {
      onError("Description and amount required");
      return;
    }
    onSave(data?.id ?? null, { custId, desc: desc.trim(), amount: amt, status, validUntil });
  };

  return (
    <div className="modal-overlay open" onClick={overlayClick}>
      <form className="modal" onSubmit={submit}>
        <h2>{data ? "Edit" : "New"} Quotation</h2>
        <div className="form-grid">
          <div className="field full">
            <label>Customer</label>
            <select className="field-inp" value={custId} onChange={(e) => setCustId(e.target.value)}>
              {customers.map((c) => (
                <option key={c.id} value={c.id}>{c.name} ({c.cell})</option>
              ))}
            </select>
          </div>
          <div className="field full">
            <label>Description</label>
            <textarea className="field-inp" value={desc} onChange={(e) => setDesc(e.target.value)} />
          </div>
          <div className="field">
            <label>Amount ($)</label>
            <input className="field-inp" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} />
          </div>
          <div className="field">
            <label>Status</label>
            <select className="field-inp" value={status} onChange={(e) => setStatus(e.target.value as QuotationStatus)}>
              {(["draft", "sent", "accepted", "declined"] as QuotationStatus[]).map((s) => (
                <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Valid Until</label>
            <input className="field-inp" type="date" value={validUntil} onChange={(e) => setValidUntil(e.target.value)} />
          </div>
        </div>
        <div className="modal-btns">
          <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
          <button type="submit" className="btn-primary" style={{ width: "auto", padding: "9px 22px" }}>
            {data ? "Update" : "Save"} Quotation
          </button>
        </div>
      </form>
    </div>
  );
}
