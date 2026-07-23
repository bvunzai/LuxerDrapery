"use client";

import { useCart } from "./CartProvider";

export default function Nav() {
  const { count, openCart } = useCart();
  return (
    <nav>
      <div className="nav-inner">
        <div className="logo">
          Luxer <span>Drapery</span> Designs
        </div>
        <ul className="nav-links">
          <li><a href="#features">Features</a></li>
          <li><a href="#products">Shop</a></li>
          <li><a href="#pricing">Quote</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="nav-right">
          <button className="cart-btn" onClick={openCart}>
            🛒 Cart <span className="cart-count">{count}</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
