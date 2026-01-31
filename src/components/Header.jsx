import React from "react";
import { NavLink } from "react-router-dom";
import { useApp } from "../context/AppContext.jsx";

export function Header() {
  const { cartItems } = useApp();

  return (
    <header className="app-header">
      <div>
        <h1 className="app-title">PrintFlow</h1>
        <p className="app-subtitle">
          Smart Customization &amp; WhatsApp Integrated Ordering System
        </p>
      </div>
      <div className="app-header-right">
        <nav className="view-switcher">
          <NavLink
            to="/"
            end
            className={({ isActive }) => `view-tab ${isActive ? "view-tab-active" : ""}`}
          >
            Customize
          </NavLink>
          <NavLink
            to="/cart"
            className={({ isActive }) => `view-tab ${isActive ? "view-tab-active" : ""}`}
          >
            Cart ({cartItems.length})
          </NavLink>
          <NavLink
            to="/login"
            className={({ isActive }) => `view-tab ${isActive ? "view-tab-active" : ""}`}
          >
            Sign in
          </NavLink>
        </nav>
        <div className="app-badge">PrintFlow · Production</div>
      </div>
    </header>
  );
}
