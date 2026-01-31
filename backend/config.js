import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

dotenv.config({ path: path.join(__dirname, ".env") });

export const NODE_ENV = process.env.NODE_ENV || "development";
export const PORT = Number(process.env.PORT) || 3001;
export const CORS_ORIGIN = process.env.CORS_ORIGIN || "http://localhost:5173";
export const DATABASE_PATH = process.env.DATABASE_PATH || path.join(__dirname, "data", "printflow.db");

export const isDev = NODE_ENV === "development";
