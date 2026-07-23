"use client";

import { createContext, useContext, useMemo, useState, useCallback, ReactNode } from "react";

export interface CartItem {
  name: string;
  price: number;
  icon: string;
  qty: number;
}

interface CartContextValue {
  cart: CartItem[];
  count: number;
  total: number;
  cartOpen: boolean;
  paymentOpen: boolean;
  addToCart: (item: { name: string; price: number; icon: string }) => void;
  removeFromCart: (index: number) => void;
  changeQty: (index: number, delta: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  openPayment: () => void;
  closePayment: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [paymentOpen, setPaymentOpen] = useState(false);

  const openCart = useCallback(() => setCartOpen(true), []);
  const closeCart = useCallback(() => setCartOpen(false), []);

  const addToCart = useCallback((item: { name: string; price: number; icon: string }) => {
    setCart((prev) => {
      const existing = prev.findIndex((c) => c.name === item.name);
      if (existing >= 0) {
        const next = [...prev];
        next[existing] = { ...next[existing], qty: next[existing].qty + 1 };
        return next;
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setCartOpen(true);
  }, []);

  const removeFromCart = useCallback((index: number) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const changeQty = useCallback((index: number, delta: number) => {
    setCart((prev) =>
      prev
        .map((c, i) => (i === index ? { ...c, qty: c.qty + delta } : c))
        .filter((c) => c.qty > 0)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const openPayment = useCallback(() => {
    setCart((prev) => {
      if (prev.length > 0) {
        setCartOpen(false);
        setPaymentOpen(true);
      }
      return prev;
    });
  }, []);
  const closePayment = useCallback(() => setPaymentOpen(false), []);

  const count = useMemo(() => cart.reduce((n, c) => n + c.qty, 0), [cart]);
  const total = useMemo(() => cart.reduce((n, c) => n + c.price * c.qty, 0), [cart]);

  const value: CartContextValue = {
    cart,
    count,
    total,
    cartOpen,
    paymentOpen,
    addToCart,
    removeFromCart,
    changeQty,
    clearCart,
    openCart,
    closeCart,
    openPayment,
    closePayment,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within a CartProvider");
  return ctx;
}
