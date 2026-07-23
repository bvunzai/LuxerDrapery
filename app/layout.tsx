import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Luxer Drapery Designs",
  description:
    "Elegant curtains, intelligent finances. Shop curtain packages with secure EcoCash & PayNow mobile checkout.",
};

// Root layout only owns <html>/<body>. Each route group supplies its own
// provider and stylesheet: (store) → CartProvider + store.css, (admin) →
// AppProvider + globals.css. This keeps the two apps' global styles isolated.
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
