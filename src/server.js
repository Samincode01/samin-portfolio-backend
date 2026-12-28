import { pathToFileURL } from "node:url";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";
import { toNodeHandler } from "better-auth/node";

import { env } from "./config/env.js";
import { connectDB, disconnectDB, getNativeDb } from "./config/db.js";
import { ensureAuth, initAuth } from "./config/auth.js";
import { apiRateLimiter, authRateLimiter } from "./middleware/rateLimiter.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import apiRoutes from "./routes/index.js";

export function createApp(customAuth = null) {
  const app = express();

  // Trust first reverse proxy (Vercel, Render, Railway, Nginx, etc.)
  app.set("trust proxy", 1);

  // Security headers & CORS
  app.use(helmet());
  app.use(
    cors({
      origin: env.FRONTEND_URL,
      credentials: true,
      methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
      allowedHeaders: ["Content-Type", "Authorization"],
    })
  );

  // Request logging
  app.use(morgan(env.isProduction ? "combined" : "dev"));

  // Guarantee MongoDB connection & Better Auth initialization on cold starts
  if (!customAuth) {
    app.use(async (_req, _res, next) => {
      try {
        await connectDB();
        ensureAuth();
        return next();
      } catch (err) {
        return next(err);
      }
    });
  }

  // Strict rate limit & Better Auth handler MUST be mounted before express.json()
  app.use("/api/auth", authRateLimiter);
  let authHandler = customAuth ? toNodeHandler(customAuth) : null;
  app.all("/api/auth/*", (req, res, next) => {
    try {
      if (!authHandler) {
        authHandler = toNodeHandler(ensureAuth());
      }
      return authHandler(req, res);
    } catch (err) {
      return next(err);
    }
  });

  // Standard rate limit for all other API routes
  app.use("/api", apiRateLimiter);

  // Body parsers
  app.use(express.json({ limit: "2mb" }));
  app.use(express.urlencoded({ extended: true, limit: "2mb" }));

  // REST API routes
  app.use("/api", apiRoutes);

  // Root health-check route
  app.get("/", (_req, res) => {
    res.status(200).json({
      success: true,
      message: "Samin Portfolio Backend API is running.",
      status: "ok",
      timestamp: new Date().toISOString(),
    });
  });

  // 404 & centralized error handler
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

const app = createApp();

async function startServer() {
  try {
    await connectDB();
    initAuth(getNativeDb());

    const server = app.listen(env.PORT, () => {
      console.log(
        `Server running in ${env.NODE_ENV} mode on port ${env.PORT} (CORS origin: ${env.FRONTEND_URL})`
      );
    });

    const shutdown = async (signal) => {
      console.log(`\nReceived ${signal}. Shutting down gracefully...`);
      server.close(async () => {
        try {
          await disconnectDB();
          console.log("MongoDB disconnected. Goodbye.");
          process.exit(0);
        } catch (err) {
          console.error("Error during shutdown:", err);
          process.exit(1);
        }
      });

      setTimeout(() => {
        console.error("Forced shutdown after timeout.");
        process.exit(1);
      }, 10000).unref();
    };

    process.on("SIGINT", () => shutdown("SIGINT"));
    process.on("SIGTERM", () => shutdown("SIGTERM"));
  } catch (err) {
    console.error("Failed to start server:", err);
    process.exit(1);
  }
}

const isDirectRun =
  process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href;

if (!process.env.VERCEL && isDirectRun) {
  startServer();
}

export default app;
