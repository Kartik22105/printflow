import React from "react";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext.jsx";

export function WhatsAppPreview() {
  const { showWhatsAppPreview, whatsAppMessage, generateWhatsAppPreview, customerName, customerPhone, cartItems } = useApp();

  const handleGenerate = () => {
    if (!customerName?.trim() || !customerPhone?.trim()) {
      toast.error("Please fill Customer Name and WhatsApp Number.");
      return;
    }
    if (cartItems.length === 0) {
      toast.error("Cart is empty. Please add at least one item.");
      return;
    }
    generateWhatsAppPreview();
  };

  return (
    <section className="panel">
      <div className="panel-header-row">
        <div>
          <h2 className="panel-title">WhatsApp Notification</h2>
          <p className="panel-subtitle">Auto-generate an order confirmation message for the customer.</p>
        </div>
        <div className="hint-chip hint-chip-outline">Live Preview Only</div>
      </div>

      <button type="button" className="primary-btn full-width-btn" onClick={handleGenerate}>
        Generate WhatsApp Confirmation
      </button>

      {showWhatsAppPreview && (
        <div className="whatsapp-preview">
          <div className="whatsapp-header">
            <div className="whatsapp-avatar">WA</div>
            <div>
              <div className="whatsapp-title">Admin Message Preview</div>
              <div className="whatsapp-subtitle">This is how the message will look in WhatsApp.</div>
            </div>
          </div>
          <pre className="whatsapp-body">{whatsAppMessage}</pre>
        </div>
      )}
    </section>
  );
}
