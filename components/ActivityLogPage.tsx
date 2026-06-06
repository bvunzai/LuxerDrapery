"use client";

import { useApp } from "@/contexts/AppContext";
import ActivityList from "./ActivityList";

export default function ActivityLogPage() {
  const { activity } = useApp();

  return (
    <>
      <div className="page-header">
        <div>
          <div className="page-title">Activity Log</div>
          <div className="page-sub">All system events</div>
        </div>
      </div>
      <div className="table-wrap">
        <ActivityList items={activity} emptyText="No activity recorded." />
      </div>
    </>
  );
}
