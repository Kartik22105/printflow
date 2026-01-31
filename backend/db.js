import Database from "better-sqlite3";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { DATABASE_PATH } from "./config.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function ensureDataDir() {
  const dir = path.dirname(DATABASE_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

let db = null;

export function getDb() {
  if (db) return db;
  ensureDataDir();
  db = new Database(DATABASE_PATH);
  db.pragma("journal_mode = WAL");
  runMigrations(db);
  return db;
}

function runMigrations(database) {
  database.exec(`
    CREATE TABLE IF NOT EXISTS orders (
      id TEXT PRIMARY KEY,
      created_at TEXT NOT NULL,
      customer_name TEXT NOT NULL,
      customer_phone TEXT NOT NULL,
      design_link TEXT DEFAULT '',
      notes TEXT DEFAULT '',
      grand_total REAL NOT NULL,
      status TEXT DEFAULT 'pending'
    );
    CREATE TABLE IF NOT EXISTS order_items (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      order_id TEXT NOT NULL,
      category_id TEXT NOT NULL,
      category_name TEXT NOT NULL,
      length REAL NOT NULL,
      width REAL NOT NULL,
      quantity INTEGER NOT NULL,
      unit_price REAL NOT NULL,
      total REAL NOT NULL,
      FOREIGN KEY (order_id) REFERENCES orders(id)
    );
    CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_order_items_order_id ON order_items(order_id);
  `);
}

export function insertOrder(order) {
  const database = getDb();
  const { id, createdAt, customerName, customerPhone, designLink, notes, items, grandTotal, status } = order;
  database
    .prepare(
      `INSERT INTO orders (id, created_at, customer_name, customer_phone, design_link, notes, grand_total, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(id, createdAt, customerName, customerPhone, designLink || "", notes || "", grandTotal, status || "pending");

  const insertItem = database.prepare(
    `INSERT INTO order_items (order_id, category_id, category_name, length, width, quantity, unit_price, total)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const item of items) {
    insertItem.run(
      id,
      item.categoryId,
      item.categoryName,
      item.length,
      item.width,
      item.quantity,
      item.unitPrice,
      item.total
    );
  }
  return order;
}

export function getOrders() {
  const database = getDb();
  const orders = database.prepare("SELECT * FROM orders ORDER BY created_at DESC").all();
  const orderIds = orders.map((o) => o.id);
  if (orderIds.length === 0) return [];

  const placeholders = orderIds.map(() => "?").join(",");
  const items = database.prepare(`SELECT * FROM order_items WHERE order_id IN (${placeholders})`).all(...orderIds);

  const itemsByOrder = {};
  for (const i of items) {
    if (!itemsByOrder[i.order_id]) itemsByOrder[i.order_id] = [];
    itemsByOrder[i.order_id].push({
      categoryId: i.category_id,
      categoryName: i.category_name,
      length: i.length,
      width: i.width,
      quantity: i.quantity,
      unitPrice: i.unit_price,
      total: i.total,
    });
  }

  return orders.map((o) => ({
    id: o.id,
    createdAt: o.created_at,
    customerName: o.customer_name,
    customerPhone: o.customer_phone,
    designLink: o.design_link,
    notes: o.notes,
    grandTotal: o.grand_total,
    status: o.status,
    items: itemsByOrder[o.id] || [],
  }));
}
