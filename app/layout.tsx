import type { Metadata } from "next";
import { AppProvider } from "@/contexts/AppContext";
import LuxerApp from "@/components/LuxerApp";
import "./globals.css";

export const metadata: Metadata = {
  title: "LuxerDraperyDB",
  description: "Luxer Drapery database management",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
