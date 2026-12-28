import { ZodError } from "zod";
import { env } from "../config/env.js";
import { AppError, sendError } from "../utils/apiResponse.js";

export function notFoundHandler(req, res) {
  return sendError(res, `Route not found: ${req.method} ${req.originalUrl}`, 404);
}

export function errorHandler(err, _req, res, _next) {
  if (err instanceof AppError) {
    return sendError(res, err.message, err.statusCode, err.errors);
  }

  if (err instanceof ZodError) {
    const errors = err.issues.map((issue) => ({
      field: issue.path.join("."),
      message: issue.message,
    }));
    return sendError(res, "Validation failed.", 400, errors);
  }

  if (err?.type === "entity.parse.failed" || (err instanceof SyntaxError && err.status === 400)) {
    return sendError(res, "Malformed JSON payload.", 400);
  }

  if (err?.name === "CastError") {
    return sendError(res, `Invalid value for ${err.path}: ${err.value}`, 400);
  }

  if (err?.name === "ValidationError") {
    const errors = Object.values(err.errors || {}).map((e) => ({
      field: e.path,
      message: e.message,
    }));
    return sendError(res, "Database validation failed.", 400, errors);
  }

  if (err?.code === 11000) {
    const fields = Object.keys(err.keyPattern || err.keyValue || {});
    const fieldName = fields[0] || "field";
    return sendError(res, `Duplicate value for unique field '${fieldName}'.`, 409, [
      { field: fieldName, message: "Already exists" },
    ]);
  }

  if (!env.isProduction) {
    console.error("Unhandled error:", err);
  } else {
    console.error("Unhandled error:", err?.message || err);
  }

  return sendError(
    res,
    env.isProduction ? "Internal server error." : err?.message || "Internal server error.",
    err?.statusCode || err?.status || 500
  );
}
