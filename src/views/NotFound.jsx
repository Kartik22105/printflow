import React from "react";
import { Link } from "react-router-dom";

export function NotFound() {
  return (
    <main className="app-main view-animate" style={{ justifyContent: "center", alignItems: "center" }}>
      <section className="panel" style={{ maxWidth: "400px", textAlign: "center" }}>
        <h2 className="panel-title" style={{ fontSize: "1.5rem" }}>Page not found</h2>
        <p className="panel-subtitle">The page you're looking for doesn't exist.</p>
        <div className="empty-state" style={{ marginTop: "1rem" }}>
          <div className="empty-title">404</div>
          <div className="empty-text">Head back to customize or cart.</div>
        </div>
        <div style={{ display: "flex", gap: "0.75rem", justifyContent: "center", marginTop: "1.5rem", flexWrap: "wrap" }}>
          <Link to="/" className="primary-btn" style={{ textDecoration: "none", color: "inherit" }}>
            Customize
          </Link>
          <Link to="/cart" className="primary-btn" style={{ textDecoration: "none", color: "inherit" }}>
            Cart
          </Link>
        </div>
      </section>
    </main>
  );
}
