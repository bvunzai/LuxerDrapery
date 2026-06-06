import type { ActivityItem } from "@/lib/types";

export default function ActivityList({
  items,
  emptyText,
}: {
  items: ActivityItem[];
  emptyText: string;
}) {
  if (!items.length) {
    return (
      <div className="log-list">
        <div className="log-item">
          <div className="log-text" style={{ color: "var(--sub)", fontStyle: "italic" }}>
            {emptyText}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="log-list">
      {items.map((item, i) => (
        <div className="log-item" key={`${item.time}-${i}`}>
          <div className={`log-dot ${item.type}`} />
          <div>
            <div className="log-text">{item.text}</div>
            <div className="log-time">{item.time}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
