import React from "react";
import { useApp } from "../context/AppContext.jsx";

export function CategoryGrid() {
  const {
    categories,
    categoriesLoading,
    categoriesError,
    selectedCategoryId,
    setSelectedCategoryId,
    setLastClickedCategory,
    lastClickedCategory,
  } = useApp();

  if (categoriesLoading) {
    return (
      <section className="panel">
        <h2 className="panel-title">Service Categories</h2>
        <p className="panel-subtitle">Loading categories…</p>
        <div className="empty-state">
          <div className="empty-title">Loading…</div>
        </div>
      </section>
    );
  }

  if (categoriesError) {
    return (
      <section className="panel">
        <h2 className="panel-title">Service Categories</h2>
        <div className="order-error" role="alert">
          {categoriesError}
        </div>
      </section>
    );
  }

  if (!categories.length) {
    return (
      <section className="panel">
        <h2 className="panel-title">Service Categories</h2>
        <div className="empty-state">
          <div className="empty-title">No categories available</div>
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <h2 className="panel-title">Service Categories</h2>
      <p className="panel-subtitle">Choose a printing service to start customizing.</p>
      <div className="category-grid">
        {categories.map((cat) => {
          const isActive = cat.id === selectedCategoryId;
          const isLastClicked = lastClickedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              className={`category-card ${isActive ? "category-card-active" : ""} ${isLastClicked ? "category-card-pulse" : ""}`}
              style={
                isActive
                  ? { borderColor: cat.accentColor, boxShadow: `0 0 0 1px ${cat.accentColor}33` }
                  : {}
              }
              onClick={() => {
                setSelectedCategoryId(cat.id);
                setLastClickedCategory(cat.id);
              }}
            >
              <div className="category-avatar" style={{ background: cat.accentColor }}>
                {cat.name[0]}
              </div>
              <div className="category-content">
                <div className="category-name">{cat.name}</div>
                <div className="category-desc">{cat.description}</div>
                <div className="category-meta">Base Rate: ₹{cat.baseRate}/sq. unit</div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
