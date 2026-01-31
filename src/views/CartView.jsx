import React from "react";
import { CartPanel } from "../components/CartPanel.jsx";
import { OrderDetailsForm } from "../components/OrderDetailsForm.jsx";
import { WhatsAppPreview } from "../components/WhatsAppPreview.jsx";

export function CartView() {
  return (
    <main className="app-main view-animate">
      <section className="left-panel">
        <CartPanel />
      </section>
      <section className="right-panel">
        <OrderDetailsForm />
        <WhatsAppPreview />
      </section>
    </main>
  );
}
