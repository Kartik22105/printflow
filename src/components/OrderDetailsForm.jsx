import React from "react";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext.jsx";
import { sendWhatsApp } from "../lib/whatsapp.js";

export function OrderDetailsForm() {
  const {
    customerName,
    setCustomerName,
    customerPhone,
    setCustomerPhone,
    designLink,
    setDesignLink,
    notes,
    setNotes,
    orderError,
    orderPlaced,
    placingOrder,
    cartItems,
    placeOrder,
  } = useApp();

  return (
    <section className="panel">
      <h2 className="panel-title">Order Details</h2>
      <p className="panel-subtitle">Customer information and design files for this order.</p>

      <div className="field-group">
        <label className="field-label" htmlFor="customerName">Customer Name</label>
        <input
          id="customerName"
          type="text"
          className="field-input full-width"
          placeholder="Enter customer full name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>
      <div className="field-group">
        <label className="field-label" htmlFor="customerPhone">WhatsApp Number</label>
        <input
          id="customerPhone"
          type="tel"
          className="field-input full-width"
          placeholder="e.g., +91 98765 43210"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
        />
      </div>
      <div className="field-group">
        <label className="field-label" htmlFor="designLink">Design Link / File</label>
        <input
          id="designLink"
          type="text"
          className="field-input full-width"
          placeholder="Paste Google Drive / Dropbox link or file reference"
          value={designLink}
          onChange={(e) => setDesignLink(e.target.value)}
        />
      </div>
      <div className="field-group">
        <label className="field-label" htmlFor="notes">Special Instructions / Notes</label>
        <textarea
          id="notes"
          className="field-input full-width textarea"
          placeholder="Print side, margin preference, color notes, delivery date, etc."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>

      {orderError && (
        <div className="order-error" role="alert">
          {orderError}
        </div>
      )}
      {orderPlaced && (
        <div className="order-success" role="status">
          Order placed: <strong>{orderPlaced.id}</strong>. Our team will contact you shortly.
        </div>
      )}
      <button
        type="button"
        className="primary-btn full-width-btn"
        disabled={placingOrder || cartItems.length === 0}
        onClick={placeOrder}
      >
        {placingOrder ? "Placing order…" : "Place Order"}
      </button>
    </section>
  );
}
