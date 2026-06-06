"use client";

import { useMemo, useState } from "react";
import { useApp } from "@/contexts/AppContext";
import { fmt } from "@/lib/utils";

export default function CustomersPage() {
  const { customers, openModal, deleteRecord } = useApp();
  const [search, setSearch] = useState("");

  const rows = useMemo(() => {
    const q = search.toLowerCase();
    return customers.filter(
      (c) =>
        !q ||
        c.name.toLowerCase().includes(q) ||
        c.cell.includes(q) ||
        c.email.toLowerCase().includes(q),
    );
  }, [customers, search]);

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Customers</div>
          <div className="page-sub">{rows.length} records</div>
        </div>
        <button type="button" className="btn-add" onClick={() => openModal("customer")}>
          + Add Customer
        </button>
      </div>
      <div className="table-wrap">
        <div className="table-toolbar">
          <input
            className="search-box"
            placeholder="Search customers…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Cell Number</th>
              <th>Email</th>
              <th>Address</th>
              <th>Joined</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.length ? (
              rows.map((c) => (
                <tr key={c.id}>
                  <td>
                    <span style={{ color: "var(--gold)", fontWeight: 700 }}>{c.id}</span>
                  </td>
                  <td>
                    <strong>{c.name}</strong>
                  </td>
                  <td>{c.cell}</td>
                  <td style={{ color: "var(--sub)" }}>{c.email}</td>
                  <td style={{ color: "var(--sub)" }}>{c.address}</td>
                  <td style={{ color: "var(--sub)" }}>{fmt(c.joined)}</td>
                  <td>
                    <button type="button" className="btn-sm btn-edit" onClick={() => openModal("customer", c)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="btn-sm btn-del"
                      onClick={() => deleteRecord("customer", c.id, c.name)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr className="empty-row">
                <td colSpan={7}>No customers found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
