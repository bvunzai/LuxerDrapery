"use client";

import { useApp } from "@/contexts/AppContext";
import type { PageName } from "@/lib/types";
import DashboardPage from "./DashboardPage";
import CustomersPage from "./CustomersPage";
import InvoicesPage from "./InvoicesPage";
import QuotationsPage from "./QuotationsPage";
import ActivityLogPage from "./ActivityLogPage";
import FormModal from "./FormModal";
import PreviewModal from "./PreviewModal";
import Toast from "./Toast";

type NavEntry =
  | { kind: "item"; page: PageName; icon: string; label: string }
  | { kind: "section"; label: string };

const NAV: NavEntry[] = [
  { kind: "item", page: "dashboard", icon: "🏠", label: "Dashboard" },
  { kind: "section", label: "Records" },
  { kind: "item", page: "customers", icon: "👥", label: "Customers" },
  { kind: "item", page: "invoices", icon: "🧾", label: "Invoices" },
  { kind: "item", page: "quotations", icon: "📋", label: "Quotations" },
  { kind: "section", label: "System" },
  { kind: "item", page: "activitylog", icon: "📜", label: "Activity Log" },
];

export default function AppShell() {
  const { currentUser, logout, activePage, setActivePage } = useApp();

  if (!currentUser) return null;

  return (
    <>
      <div id="appShell">
        <div className="topbar">
          <div className="tb-logo">
            Luxer <span>Drapery</span> DB
          </div>
          <div className="tb-right">
            <div className="tb-user">
              Logged in as <strong>{currentUser.username} ({currentUser.role})</strong>
            </div>
            <button type="button" className="logout-btn" onClick={() => void logout()}>
              Logout
            </button>
          </div>
        </div>
        <div className="layout">
          <div className="sidebar">
            {NAV.map((entry, i) =>
              entry.kind === "section" ? (
                <div key={`section-${i}`} className="nav-section">
                  {entry.label}
                </div>
              ) : (
                <button
                  key={entry.page}
                  type="button"
                  className={`nav-item${activePage === entry.page ? " active" : ""}`}
                  onClick={() => setActivePage(entry.page)}
                >
                  <span className="nav-icon">{entry.icon}</span>
                  {entry.label}
                </button>
              ),
            )}
          </div>
          <div className="main">
            <div className={`page${activePage === "dashboard" ? " active" : ""}`}>
              <DashboardPage />
            </div>
            <div className={`page${activePage === "customers" ? " active" : ""}`}>
              <CustomersPage />
            </div>
            <div className={`page${activePage === "invoices" ? " active" : ""}`}>
              <InvoicesPage />
            </div>
            <div className={`page${activePage === "quotations" ? " active" : ""}`}>
              <QuotationsPage />
            </div>
            <div className={`page${activePage === "activitylog" ? " active" : ""}`}>
              <ActivityLogPage />
            </div>
          </div>
        </div>
      </div>
      <FormModal />
      <PreviewModal />
      <Toast />
    </>
  );
}
