import React from "react";
import { Link } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export function MiniCart() {
  const { cartItems, grandTotal, lastAddedItemId } = useApp();

  return (
    <section className="panel">
      <h2 className="panel-title">Mini Cart</h2>
      <p className="panel-subtitle">
        Quick overview of items you've added. Full details in Cart view.
      </p>

      {cartItems.length === 0 ? (
        <div className="empty-state">
          <div className="empty-title">No items yet</div>
          <div className="empty-text">Add a customized item from the studio to see it here.</div>
        </div>
      ) : (
        <>
          <div className="cart-list">
            {cartItems.slice(0, 3).map((item) => (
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
                </div>
              </div>
            ))}
          </div>
          {cartItems.length > 3 && (
            <div className="empty-text">+ {cartItems.length - 3} more item(s) in cart</div>
          )}
          <div className="cart-footer">
            <div className="cart-total-label">Grand Total</div>
            <div className="cart-total-value">₹{grandTotal.toFixed(2)}</div>
          </div>
          <Link to="/cart" className="primary-btn full-width-btn" style={{ display: "block", textAlign: "center", textDecoration: "none", color: "inherit" }}>
            Open Cart
          </Link>
        </>
      )}
    </section>
  );
}
