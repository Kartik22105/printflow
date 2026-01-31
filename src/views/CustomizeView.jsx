import React from "react";
import { CategoryGrid } from "../components/CategoryGrid.jsx";
import { CustomizationStudio } from "../components/CustomizationStudio.jsx";
import { MiniCart } from "../components/MiniCart.jsx";

export function CustomizeView() {
  return (
    <main className="app-main view-animate">
      <section className="left-panel">
        <CategoryGrid />
        <CustomizationStudio />
      </section>
      <section className="right-panel">
        <MiniCart />
      </section>
    </main>
  );
}
