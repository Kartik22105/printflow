import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import "./index.css";
import { AppProvider } from "./context/AppContext.jsx";
import { Header } from "./components/Header.jsx";
import { CustomizeView } from "./views/CustomizeView.jsx";
import { CartView } from "./views/CartView.jsx";
import { NotFound } from "./views/NotFound.jsx";

// Supabase auth pages
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { ProtectedRoute } from "./components/ProtectedRoute.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <div className="app-root">
          <Header />
          <Routes>
            <Route path="/" element={<CustomizeView />} />
            <Route path="/cart" element={<CartView />} />

            {/* Auth / Dashboard */}
            <Route path="/login" element={<Login />} />
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: { background: "var(--bg-elevated)", color: "var(--text-main)", border: "1px solid var(--border-subtle)" },
          }}
        />
      </AppProvider>
    </BrowserRouter>
  );
}
