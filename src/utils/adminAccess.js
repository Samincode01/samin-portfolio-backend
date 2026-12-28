import { env } from "../config/env.js";
import { AllowedAdmin } from "../models/AllowedAdmin.js";

export function normalizeEmail(email) {
  return String(email || "").trim().toLowerCase();
}

export function isOwnerEmail(email) {
  const normalized = normalizeEmail(email);
  return Boolean(normalized) && normalized === env.ADMIN_EMAIL;
}

export async function isEmailAllowedAdmin(email) {
  const normalized = normalizeEmail(email);
  if (!normalized) return false;

  // Permanent Owner is always authorized and can never be locked out
  if (normalized === env.ADMIN_EMAIL) {
    return true;
  }

  const allowed = await AllowedAdmin.exists({ email: normalized });
  return Boolean(allowed);
}
