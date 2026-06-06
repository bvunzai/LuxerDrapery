export function fmt(d?: string) {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });
}

export function pad(n: number, p: number) {
  return String(n).padStart(p, "0");
}

export function nowLocale() {
  return new Date().toLocaleString("en-GB");
}

export function todayISO() {
  return new Date().toISOString().slice(0, 10);
}
