import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export function CartPanel() {
  const { cartItems, grandTotal, lastAddedItemId, removeFromCart } = useApp();

  if (cartItems.length === 0) {
    return (
      <section className="panel">
        <h2 className="panel-title">Cart</h2>
        <p className="panel-subtitle">Review, edit or remove items before confirming the order.</p>
        <div className="empty-state">
          <div className="empty-title">Your cart is empty</div>
          <div className="empty-text">Go back to Customize tab and add some items first.</div>
          <Link to="/" className="primary-btn" style={{ display: "inline-block", marginTop: "0.5rem", textDecoration: "none", color: "inherit" }}>
            ← Back to Customization
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2 className="panel-title">Cart</h2>
      <p className="panel-subtitle">Review, edit or remove items before confirming the order.</p>
      <div className="cart-list">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className={`cart-item ${lastAddedItemId === item.id ? "cart-item-highlight" : ""}`}
          >
            <div className="cart-item-main">
              <div className="cart-item-title">{item.categoryName}</div>
              <div className="cart-item-meta">
                {item.length} × {item.width} units · Qty: {item.quantity}
              </div>
            </div>
            <div className="cart-item-side">
              <div className="cart-item-price">₹{item.total.toFixed(2)}</div>
              <button type="button" className="ghost-btn" onClick={() => removeFromCart(item.id)}>
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-footer">
        <div className="cart-total-label">Grand Total</div>
        <div className="cart-total-value">₹{grandTotal.toFixed(2)}</div>
      </div>
    </section>
  );
}
