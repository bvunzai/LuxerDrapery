import type { Metadata } from "next";
import { CartProvider } from "@/components/store/CartProvider";
import "../store.css";

export const metadata: Metadata = {
  title: "Luxer Drapery Designs — Shop",
  description:
    "Shop luxury curtain packages, get an instant custom quote, and pay securely via EcoCash or PayNow mobile money.",
};

export default function StoreLayout({ children }: { children: React.ReactNode }) {
  return <CartProvider>{children}</CartProvider>;
}
