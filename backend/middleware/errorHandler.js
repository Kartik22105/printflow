import { isDev } from "../config.js";

/**
 * Global error handler. Logs error and sends consistent JSON response.
 */
export function errorHandler(err, req, res, next) {
  const status = err.status ?? err.statusCode ?? 500;
  const message = err.message || "Internal server error";
  if (status >= 500) {
    console.error("[ERROR]", err.stack || err);
  } else {
    console.warn("[WARN]", message);
  }
  res.status(status).json({
    success: false,
    error: err.code || (status >= 500 ? "INTERNAL_ERROR" : "BAD_REQUEST"),
    message: isDev ? message : status >= 500 ? "Something went wrong." : message,
  });
}
