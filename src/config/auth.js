import { betterAuth, APIError } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { fromNodeHeaders } from "better-auth/node";
import { env } from "./env.js";
import { getNativeDb } from "./db.js";
import { isEmailAllowedAdmin, normalizeEmail } from "../utils/adminAccess.js";

let authInstance = null;

export function initAuth(db) {
  if (!db) {
    throw new Error(
      "A connected MongoDB Db instance is required to initialize Better Auth."
    );
  }

  const useCrossSiteCookies = env.isProduction || env.isVercel;

  authInstance = betterAuth({
    database: mongodbAdapter(db),
    secret: env.BETTER_AUTH_SECRET,
    baseURL: env.BETTER_AUTH_URL,
    trustedOrigins: [env.FRONTEND_URL],
    emailAndPassword: {
      enabled: true,
    },
    advanced: {
      useSecureCookies: useCrossSiteCookies,
      defaultCookieAttributes: {
        sameSite: useCrossSiteCookies ? "none" : "lax",
        secure: useCrossSiteCookies,
        httpOnly: true,
        path: "/",
      },
    },
    databaseHooks: {
      user: {
        create: {
          before: async (user) => {
            const normalizedEmail = normalizeEmail(user?.email);
            const allowed = await isEmailAllowedAdmin(normalizedEmail);

            if (!allowed) {
              throw new APIError("FORBIDDEN", {
                message: "Sign-up is restricted to authorized administrators.",
              });
            }

            return {
              data: {
                ...user,
                email: normalizedEmail,
              },
            };
          },
        },
      },
    },
  });

  return authInstance;
}

export function ensureAuth() {
  if (!authInstance) {
    return initAuth(getNativeDb());
  }
  return authInstance;
}

export function getAuth() {
  if (!authInstance) {
    throw new Error(
      "Better Auth has not been initialized. Call initAuth(db) first."
    );
  }
  return authInstance;
}

export async function getSessionFromRequest(req) {
  const auth = ensureAuth();
  return auth.api.getSession({
    headers: fromNodeHeaders(req.headers),
  });
}
