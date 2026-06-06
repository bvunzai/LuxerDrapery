"use client";

import { useApp } from "@/contexts/AppContext";

export default function Toast() {
  const { toast } = useApp();
  const className = ["show", toast.type].filter(Boolean).join(" ");

  return (
    <div id="toast" className={toast.msg ? className : ""}>
      {toast.msg}
    </div>
  );
}
