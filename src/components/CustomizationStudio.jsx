import React from "react";
import toast from "react-hot-toast";
import { useApp } from "../context/AppContext.jsx";

export function CustomizationStudio() {
  const {
    selectedCategory,
    length,
    setLength,
    width,
    setWidth,
    quantity,
    setQuantity,
    unitPrice,
    lineTotal,
    addToCart,
  } = useApp();

  if (!selectedCategory) return null;

  return (
    <section className="panel">
      <div className="panel-header-row">
        <div>
          <h2 className="panel-title">Customization Studio</h2>
          <p className="panel-subtitle">
            Configure your <span className="highlight">{selectedCategory.name}</span> with real-time pricing.
          </p>
        </div>
        <div className="hint-chip">{selectedCategory.aspectHint}</div>
      </div>

      <div className="studio-layout">
        <div className="studio-preview">
          <div className="preview-label">Live Preview (Reference)</div>
          <div className="preview-card">
            <div className="preview-banner">{selectedCategory.name} Mockup</div>
            <div className="preview-body">
              <div className="preview-size">
                {length || 0} × {width || 0}
                <span className="preview-unit"> units</span>
              </div>
              <div className="preview-price">
                Est. Unit Price:{" "}
                <span className="highlight">
                  ₹{Number.isFinite(unitPrice) ? unitPrice.toFixed(2) : "0.00"}
                </span>
              </div>
              <div className="preview-note">This is a visual reference only. Final print may vary.</div>
            </div>
          </div>
        </div>

        <div className="studio-sidebar">
          <div className="field-group">
            <label className="field-label" htmlFor="length">Length</label>
            <div className="field-row">
              <input
                id="length"
                type="number"
                min="0"
                className="field-input"
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
              <span className="field-addon">units</span>
            </div>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="width">Width</label>
            <div className="field-row">
              <input
                id="width"
                type="number"
                min="0"
                className="field-input"
                value={width}
                onChange={(e) => setWidth(e.target.value)}
              />
              <span className="field-addon">units</span>
            </div>
          </div>
          <div className="field-group">
            <label className="field-label" htmlFor="quantity">Quantity</label>
            <div className="field-row">
              <input
                id="quantity"
                type="number"
                min="1"
                className="field-input"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
              />
              <span className="field-addon">pcs</span>
            </div>
          </div>

          <div className="price-summary">
            <div className="price-row">
              <span>Unit Price</span>
              <span className="highlight">₹{Number.isFinite(unitPrice) ? unitPrice.toFixed(2) : "0.00"}</span>
            </div>
            <div className="price-row">
              <span>Quantity</span>
              <span>{quantity || 0}</span>
            </div>
            <div className="price-row price-row-total">
              <span>Line Total</span>
              <span className="highlight">₹{Number.isFinite(lineTotal) ? lineTotal.toFixed(2) : "0.00"}</span>
            </div>
          </div>

          <button
            type="button"
            className="primary-btn"
            onClick={() => {
              const l = Number(length);
              const w = Number(width);
              const q = Number(quantity);
              if (!l || !w || !q || l <= 0 || w <= 0 || q <= 0) {
                toast.error("Please enter valid positive values for Length, Width and Quantity.");
                return;
              }
              addToCart();
              toast.success("Added to cart");
            }}
          >
            + Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}
