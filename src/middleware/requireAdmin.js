import { getSessionFromRequest } from "../config/auth.js";
import { isEmailAllowedAdmin, normalizeEmail } from "../utils/adminAccess.js";
import { sendError } from "../utils/apiResponse.js";

export async function requireAdmin(req, res, next) {
  try {
    const session = await getSessionFromRequest(req);

    if (!session || !session.user) {
      return sendError(res, "Authentication required.", 401);
    }

    const userEmail = normalizeEmail(session.user.email);
    const allowed = await isEmailAllowedAdmin(userEmail);

    if (!allowed) {
      return sendError(res, "Forbidden: administrator access required.", 403);
    }

    req.user = session.user;
    req.session = session.session;
    return next();
  } catch (err) {
    return next(err);
  }
}

export async function isRequestAdmin(req) {
  try {
    const session = await getSessionFromRequest(req);
    if (!session || !session.user) return false;

    const userEmail = normalizeEmail(session.user.email);
    return await isEmailAllowedAdmin(userEmail);
  } catch {
    return false;
  }
}
