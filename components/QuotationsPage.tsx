"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/contexts/AppContext";
import type { QuotationStatus } from "@/lib/types";
import { fmt } from "@/lib/utils";

export default function QuotationsPage() {
  const { quotations, getCustomer, openModal, openPreview, deleteRecord } = useApp();
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<QuotationStatus | "">("");

  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return quotations.filter((qt) => {
      const c = getCustomer(qt.custId);
      const matchQ =
        !q ||
        qt.id.toLowerCase().includes(q) ||
        (c?.name || "").toLowerCase().includes(q) ||
        qt.desc.toLowerCase().includes(q);
      const matchS = !statusFilter || qt.status === statusFilter;
      return matchQ && matchS;
    });
  }, [quotations, search, statusFilter, getCustomer]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Quotations</div>
          <div className="page-sub">{rows.length} records</div>
        </div>
        <button type="button" className="btn-add" onClick={() => openModal("quotation")}>
          + New Quotation
        </button>
      </div>
      <div className="table-wrap">
        <div className="table-toolbar">
          <input
            className="search-box"
            placeholder="Search quotations…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <select
            className="search-box"
            style={{ width: 150 }}
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as QuotationStatus | "")}
          >
            <option value="">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="sent">Sent</option>
            <option value="accepted">Accepted</option>
            <option value="declined">Declined</option>
          </select>
        </div>
        <table>
          <thead>
            <tr>
              <th>Quote #</th>
              <th>Customer</th>
              <th>Description</th>
              <th>Amount</th>
              <th>Status</th>
              <th>Valid Until</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((qt) => {
                const c = getCustomer(qt.custId);
                return (
                  <tr key={qt.id}>
                    <td>
                      <span style={{ color: "var(--gold)", fontWeight: 700 }}>{qt.id}</span>
                    </td>
                    <td>{c?.name || "—"}</td>
                    <td style={{ color: "var(--sub)", maxWidth: 200 }}>{qt.desc}</td>
                    <td>
                      <strong>${qt.amount.toLocaleString()}</strong>
                    </td>
                    <td>
                      <span className={`badge badge-${qt.status}`}>{qt.status}</span>
                    </td>
                    <td style={{ color: "var(--sub)" }}>{fmt(qt.validUntil)}</td>
                    <td>
                      <button type="button" className="btn-sm btn-view" onClick={() => openPreview("quotation", qt.id)}>
                        View
                      </button>
                      <button type="button" className="btn-sm btn-edit" onClick={() => openModal("quotation", qt)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn-sm btn-del"
                        onClick={() => deleteRecord("quotation", qt.id, qt.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr className="empty-row">
                <td colSpan={7}>No quotations found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
