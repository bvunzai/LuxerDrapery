"use client";

import { products } from "@/lib/products";
import { useCart } from "./CartProvider";

export default function Products() {
  const { addToCart } = useCart();
  return (
    <section id="products" style={{ background: "#fdf6f0" }}>
      <div className="container">
        <div style={{ textAlign: "center" }}>
          <div className="sec-label">Our Products</div>
          <div className="sec-title">Shop Curtain Packages</div>
          <div className="divider" style={{ margin: "20px auto" }} />
          <p className="sec-sub" style={{ margin: "0 auto" }}>
            Select a package, add to cart, and pay securely via EcoCash or PayNow.
          </p>
        </div>
        <div className="products-grid">
          {products.map((p) => (
            <div className="prod-card" key={p.name}>
              <div className="prod-img">{p.icon}</div>
              <div className="prod-body">
                <div className="prod-name">{p.name}</div>
                <div className="prod-desc">{p.desc}</div>
                <div className="prod-price">${p.price.toFixed(2)}</div>
                <button
                  className="add-cart"
                  onClick={() => addToCart({ name: p.name, price: p.price, icon: p.icon })}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
