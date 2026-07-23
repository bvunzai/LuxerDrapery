import type { Metadata } from "next";
import { AppProvider } from "@/contexts/AppContext";
import "../globals.css";

export const metadata: Metadata = {
  title: "LuxerDraperyDB",
  description: "Luxer Drapery database management",
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AppProvider>{children}</AppProvider>;
}
