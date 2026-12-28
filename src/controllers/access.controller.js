import { env } from "../config/env.js";
import { getNativeDb } from "../config/db.js";
import { getAuth } from "../config/auth.js";
import { AllowedAdmin } from "../models/AllowedAdmin.js";
import { isOwnerEmail, normalizeEmail } from "../utils/adminAccess.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getAccessOverview(_req, res, next) {
  try {
    const db = getNativeDb();

    const [allowedDocs, users, sessions] = await Promise.all([
      AllowedAdmin.find().sort({ createdAt: -1 }).lean(),
      db.collection("user").find({}).sort({ createdAt: -1 }).toArray(),
      db.collection("session").find({}).toArray(),
    ]);

    const now = Date.now();
    const activeSessionCounts = new Map();

    for (const s of sessions) {
      const expiresAt = s.expiresAt ? new Date(s.expiresAt).getTime() : Infinity;
      if (expiresAt > now && s.userId != null) {
        const key = String(s.userId);
        activeSessionCounts.set(key, (activeSessionCounts.get(key) || 0) + 1);
      }
    }

    const allowedEmails = [
      {
        email: env.ADMIN_EMAIL,
        role: "owner",
        isOwner: true,
        addedBy: "system",
        createdAt: null,
      },
      ...allowedDocs
        .filter((doc) => !isOwnerEmail(doc.email))
        .map((doc) => ({
          _id: doc._id,
          email: doc.email,
          role: doc.role || "admin",
          isOwner: false,
          addedBy: doc.addedBy || "",
          createdAt: doc.createdAt || null,
        })),
    ];

    const registeredUsers = users.map((u) => {
      const idStr = u.id ? String(u.id) : String(u._id);
      const oidStr = String(u._id);
      const sessionCount =
        (activeSessionCounts.get(idStr) || 0) +
        (oidStr !== idStr ? activeSessionCounts.get(oidStr) || 0 : 0);

      return {
        id: idStr,
        name: u.name || "",
        email: normalizeEmail(u.email),
        createdAt: u.createdAt || null,
        activeSessionCount: sessionCount,
        isOwner: isOwnerEmail(u.email),
      };
    });

    return sendSuccess(res, {
      allowedEmails,
      registeredUsers,
    });
  } catch (err) {
    return next(err);
  }
}

export async function allowAdmin(req, res, next) {
  try {
    const { email, name, password } = req.body;
    const addedBy = normalizeEmail(req.user?.email);

    if (isOwnerEmail(email)) {
      return next(
        new AppError("The owner email is already permanently authorized.", 409)
      );
    }

    let allowedAdmin = await AllowedAdmin.findOne({ email }).lean();

    if (allowedAdmin && !password) {
      return next(
        new AppError("This email is already in the allowed admin list.", 409)
      );
    }

    if (!allowedAdmin) {
      allowedAdmin = (
        await AllowedAdmin.create({
          email,
          role: "admin",
          addedBy,
        })
      ).toObject();
    }

    let accountCreated = false;

    if (password) {
      const db = getNativeDb();
      const existingUser = await db.collection("user").findOne({
        email: new RegExp(`^${escapeRegex(email)}$`, "i"),
      });

      if (!existingUser) {
        const displayName = name || email.split("@")[0];
        await getAuth().api.signUpEmail({
          body: {
            email,
            password,
            name: displayName,
          },
        });
        accountCreated = true;
      }
    }

    return sendSuccess(
      res,
      {
        allowedAdmin: {
          ...allowedAdmin,
          isOwner: false,
        },
        accountCreated,
      },
      201
    );
  } catch (err) {
    return next(err);
  }
}

export async function revokeAdmin(req, res, next) {
  try {
    const { email, deleteAccount } = req.body;
    const currentUserEmail = normalizeEmail(req.user?.email);

    if (isOwnerEmail(email)) {
      return next(
        new AppError(
          "Forbidden: cannot revoke access for the permanent owner.",
          403
        )
      );
    }

    if (email === currentUserEmail) {
      return next(
        new AppError(
          "Forbidden: you cannot revoke your own active admin access.",
          403
        )
      );
    }

    const allowedDeleteResult = await AllowedAdmin.deleteOne({ email });

    const db = getNativeDb();
    const emailRegex = new RegExp(`^${escapeRegex(email)}$`, "i");
    const matchingUsers = await db
      .collection("user")
      .find({ email: emailRegex })
      .toArray();

    let sessionsRevoked = 0;
    let accountDeleted = false;

    if (matchingUsers.length > 0) {
      const userIdValues = [];
      for (const u of matchingUsers) {
        if (u._id != null) {
          userIdValues.push(u._id, String(u._id));
        }
        if (u.id != null) {
          userIdValues.push(u.id, String(u.id));
        }
      }

      const sessionDeleteResult = await db
        .collection("session")
        .deleteMany({ userId: { $in: userIdValues } });
      sessionsRevoked = sessionDeleteResult.deletedCount || 0;

      if (deleteAccount) {
        await db
          .collection("account")
          .deleteMany({ userId: { $in: userIdValues } });
        const userDeleteResult = await db
          .collection("user")
          .deleteMany({ email: emailRegex });
        accountDeleted = (userDeleteResult.deletedCount || 0) > 0;
      }
    }

    return sendSuccess(res, {
      email,
      removedFromAllowed: (allowedDeleteResult.deletedCount || 0) > 0,
      sessionsRevoked,
      accountDeleted,
    });
  } catch (err) {
    return next(err);
  }
}
