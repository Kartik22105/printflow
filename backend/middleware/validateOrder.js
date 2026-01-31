/**
 * Validates POST /api/orders body. Attaches validated payload to req.validated or sends 400.
 */
export function validateOrder(req, res, next) {
  const { customerName, customerPhone, designLink, notes, items, grandTotal } = req.body ?? {};

  const name = typeof customerName === "string" ? customerName.trim() : "";
  const phone = typeof customerPhone === "string" ? customerPhone.trim() : "";

  if (!name || name.length < 2) {
    return res.status(400).json({
      success: false,
      error: "VALIDATION_ERROR",
      message: "Customer name is required (at least 2 characters).",
    });
  }
  if (!phone || phone.length < 10) {
    return res.status(400).json({
      success: false,
      error: "VALIDATION_ERROR",
      message: "Valid WhatsApp number is required (at least 10 digits).",
    });
  }
  if (!Array.isArray(items) || items.length === 0) {
    return res.status(400).json({
      success: false,
      error: "VALIDATION_ERROR",
      message: "Order must have at least one item.",
    });
  }

  const sanitizedItems = items.slice(0, 50).map((item) => ({
    categoryId: String(item?.categoryId ?? "").slice(0, 64),
    categoryName: String(item?.categoryName ?? "").slice(0, 128),
    length: Math.max(0, Number(item?.length) || 0),
    width: Math.max(0, Number(item?.width) || 0),
    quantity: Math.max(1, Math.min(9999, Math.floor(Number(item?.quantity) || 1))),
    unitPrice: Math.max(0, Number(item?.unitPrice) || 0),
    total: Math.max(0, Number(item?.total) || 0),
  }));

  const computedTotal = sanitizedItems.reduce((sum, i) => sum + i.total, 0);
  const total = Number(grandTotal) && !Number.isNaN(Number(grandTotal)) ? Number(grandTotal) : computedTotal;

  req.validated = {
    customerName: name.slice(0, 200),
    customerPhone: phone.slice(0, 24),
    designLink: typeof designLink === "string" ? designLink.trim().slice(0, 1024) : "",
    notes: typeof notes === "string" ? notes.trim().slice(0, 2000) : "",
    items: sanitizedItems,
    grandTotal: total,
  };
  next();
}
