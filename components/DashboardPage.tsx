"use client";

import { useApp } from "@/contexts/AppContext";
import ActivityList from "./ActivityList";

export default function DashboardPage() {
  const { stats, activity } = useApp();

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Dashboard</div>
          <div className="page-sub">LuxerDraperyDB Overview</div>
        </div>
      </div>
      <div className="stats-grid">
        <div className="stat-card gold">
          <div className="stat-label">Total Customers</div>
          <div className="stat-value">{stats.customers}</div>
          <div className="stat-note">Registered clients</div>
        </div>
        <div className="stat-card blue">
          <div className="stat-label">Total Invoices</div>
          <div className="stat-value">{stats.invoices}</div>
          <div className="stat-note">All time</div>
        </div>
        <div className="stat-card green">
          <div className="stat-label">Revenue (Paid)</div>
          <div className="stat-value">${stats.revenue.toLocaleString()}</div>
          <div className="stat-note">Paid invoices</div>
        </div>
        <div className="stat-card red">
          <div className="stat-label">Quotations</div>
          <div className="stat-value">{stats.quotes}</div>
          <div className="stat-note">All quotations</div>
        </div>
      </div>
      <div className="table-wrap">
        <div className="table-toolbar">
          <span style={{ fontSize: 13, fontWeight: 700, color: "var(--sub)" }}>Recent Activity</span>
        </div>
        <ActivityList items={activity.slice(0, 8)} emptyText="No activity yet." />
      </div>
    </>
  );
}
