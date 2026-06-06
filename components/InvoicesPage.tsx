"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/contexts/AppContext";
import type { InvoiceStatus } from "@/lib/types";
import { fmt } from "@/lib/utils";

export default function InvoicesPage() {
  const { invoices, getCustomer, openModal, openPreview, deleteRecord } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "">("");

  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return invoices.filter((i) => {
      const c = getCustomer(i.custId);
      const matchQ =
        !q ||
        i.id.toLowerCase().includes(q) ||
        (c?.name || "").toLowerCase().includes(q) ||
        i.desc.toLowerCase().includes(q);
      const matchS = !statusFilter || i.status === statusFilter;
      return matchQ && matchS;
    });
  }, [invoices, search, statusFilter, getCustomer]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Invoices</div>
          <div className="page-sub">{rows.length} records</div>
        </div>
        <button type="button" className="btn-add" onClick={() => openModal("invoice")}>
          + New Invoice
        </button>
      </div>
      <div className="table-wrap">
        <div className="table-toolbar">
          <input
            className="search-box"
            placeholder="Search invoices…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="search-box"
            style={{ width: 150 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as InvoiceStatus | "")}
          >
            <option value="">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="paid">Paid</option>
            <option value="overdue">Overdue</option>
            <option value="draft">Draft</option>
          </select>
        </div>
        <table>
          <thead>
            <tr>
              <th>Invoice #</th>
              <th>Customer</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((i) => {
                const c = getCustomer(i.custId);
                return (
                  <tr key={i.id}>
                    <td>
                      <span style={{ color: "var(--blue)", fontWeight: 700 }}>{i.id}</span>
                    </td>
                    <td>{c?.name || "—"}</td>
                    <td style={{ color: "var(--sub)", maxWidth: 200 }}>{i.desc}</td>
                    <td>
                      <strong>${i.amount.toLocaleString()}</strong>
                    </td>
                    <td>
                      <span className={`badge badge-${i.status}`}>{i.status}</span>
                    </td>
                    <td style={{ color: "var(--sub)" }}>{fmt(i.date)}</td>
                    <td>
                      <button type="button" className="btn-sm btn-view" onClick={() => openPreview("invoice", i.id)}>
                        View
                      </button>
                      <button type="button" className="btn-sm btn-edit" onClick={() => openModal("invoice", i)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-sm btn-del"
                        onClick={() => deleteRecord("invoice", i.id, i.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr className="empty-row">
                <td colSpan={7}>No invoices found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
