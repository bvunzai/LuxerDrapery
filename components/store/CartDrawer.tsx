"use client";

import { useCart } from "./CartProvider";

export default function CartDrawer() {
  const { cart, total, cartOpen, closeCart, changeQty, removeFromCart, openPayment } = useCart();

  return (
    <>
      <div className={`overlay${cartOpen ? " open" : ""}`} onClick={closeCart} />
      <div className={`cart-drawer${cartOpen ? " open" : ""}`}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="cart-close" onClick={closeCart}>
            ×
          </button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">Your cart is empty</div>
          ) : (
            cart.map((item, j) => (
              <div className="cart-item" key={item.name}>
                <div className="cart-item-icon">{item.icon}</div>
                <div style={{ flex: 1 }}>
                  <div className="cart-item-name">{item.name}</div>
                  <div className="cart-item-price">${(item.price * item.qty).toFixed(2)}</div>
                  <div className="cart-item-qty">
                    <button className="qty-btn" onClick={() => changeQty(j, -1)}>
                      -
                    </button>
                    <span className="qty-val">{item.qty}</span>
                    <button className="qty-btn" onClick={() => changeQty(j, 1)}>
                      +
                    </button>
                    <button className="cart-item-remove" onClick={() => removeFromCart(j)}>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <button className="checkout-btn" onClick={openPayment}>
              Proceed to Payment
            </button>
          </div>
        )}
      </div>
    </>
  );
}
