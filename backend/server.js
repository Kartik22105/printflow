import express from "express";
import cors from "cors";
import { PORT, CORS_ORIGIN, isDev } from "./config.js";
import { getDb, insertOrder, getOrders } from "./db.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { validateOrder } from "./middleware/validateOrder.js";

const app = express();

app.use(
  cors({
    origin: CORS_ORIGIN,
    optionsSuccessStatus: 200,
  })
);
app.use(express.json({ limit: "256kb" }));

app.use((req, res, next) => {
  const start = Date.now();
  res.on("finish", () => {
    const ms = Date.now() - start;
    console.log(`${new Date().toISOString()} ${req.method} ${req.path} ${res.statusCode} ${ms}ms`);
  });
  next();
});

const SERVICE_CATEGORIES = [
  { id: "flex", name: "Flex", description: "Outdoor flex banners with vibrant print quality.", baseRate: 10, aspectHint: "Best for large outdoor banners.", accentColor: "#22c55e" },
  { id: "poster", name: "Poster", description: "Posters for events, promotions and announcements.", baseRate: 8, aspectHint: "Ideal for indoor walls and notice boards.", accentColor: "#3b82f6" },
  { id: "idCard", name: "ID Cards", description: "Durable PVC ID cards with lanyards.", baseRate: 25, aspectHint: "Perfect for colleges, offices & events.", accentColor: "#a855f7" },
  { id: "visitingCard", name: "Visiting Cards", description: "Premium business cards with matte/gloss finish.", baseRate: 2, aspectHint: "For personal branding and networking.", accentColor: "#f97316" },
  { id: "brochure", name: "Brochures", description: "Folded brochures for product & service catalogs.", baseRate: 12, aspectHint: "Great for product showcases and menus.", accentColor: "#ec4899" },
];

app.get("/", (req, res) => {
  res.json({
    service: "PrintFlow Backend",
    message: "API is running. Use the frontend or these endpoints:",
    endpoints: {
      health: "GET /api/health",
      categories: "GET /api/categories",
      orders: "GET /api/orders",
      createOrder: "POST /api/orders",
    },
  });
});

app.get("/api/health", (req, res) => {
  try {
    getDb();
    res.json({ ok: true, service: "printflow-backend", database: "connected" });
  } catch (err) {
    res.status(503).json({ ok: false, service: "printflow-backend", database: "error", message: err.message });
  }
});

app.get("/api/categories", (req, res) => {
  res.json(SERVICE_CATEGORIES);
});

app.get("/api/orders", (req, res, next) => {
  try {
    const orders = getOrders();
    res.json(orders);
  } catch (err) {
    next(err);
  }
});

app.post("/api/orders", validateOrder, (req, res, next) => {
  try {
    const { customerName, customerPhone, designLink, notes, items, grandTotal } = req.validated;
    const id = `ORD-${Date.now()}`;
    const createdAt = new Date().toISOString();
    const order = {
      id,
      createdAt,
      customerName,
      customerPhone,
      designLink,
      notes,
      items: items.map((i) => ({
        categoryId: i.categoryId,
        categoryName: i.categoryName,
        length: i.length,
        width: i.width,
        quantity: i.quantity,
        unitPrice: i.unitPrice,
        total: i.total,
      })),
      grandTotal,
      status: "pending",
    };
    insertOrder(order);
    res.status(201).json(order);
  } catch (err) {
    next(err);
  }
});

app.use((req, res) => {
  res.status(404).json({ success: false, error: "NOT_FOUND", message: "Route not found" });
});

app.use(errorHandler);

app.listen(PORT, () => {
  getDb();
  console.log(`PrintFlow backend running at http://localhost:${PORT} (${isDev ? "development" : "production"})`);
});
