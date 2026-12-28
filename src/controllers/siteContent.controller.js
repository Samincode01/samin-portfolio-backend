import { SiteContent } from "../models/SiteContent.js";
import { siteContentSchema } from "../validators/siteContent.validator.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

function flattenToDotNotation(obj, prefix = "", out = {}) {
  for (const [key, value] of Object.entries(obj)) {
    const path = prefix ? `${prefix}.${key}` : key;
    if (
      value !== null &&
      typeof value === "object" &&
      !Array.isArray(value)
    ) {
      flattenToDotNotation(value, path, out);
    } else if (value !== undefined) {
      out[path] = value;
    }
  }
  return out;
}

export async function getAdminSiteContent(_req, res, next) {
  try {
    const content = await SiteContent.findOne().lean();
    return sendSuccess(res, content);
  } catch (err) {
    return next(err);
  }
}

export async function updateSiteContent(req, res, next) {
  try {
    const existing = await SiteContent.findOne();

    if (!existing) {
      const parsed = siteContentSchema.safeParse(req.body);
      if (!parsed.success) {
        const errors = parsed.error.issues.map((issue) => ({
          field: issue.path.join("."),
          message: issue.message,
        }));
        return next(
          new AppError(
            "Initial site content creation requires all required fields.",
            400,
            errors
          )
        );
      }

      const created = await SiteContent.create({
        singletonKey: "site_content",
        ...parsed.data,
      });
      cache.clear();
      return sendSuccess(res, created);
    }

    const $set = flattenToDotNotation(req.body);
    const updated = await SiteContent.findOneAndUpdate(
      { _id: existing._id },
      { $set },
      { new: true, runValidators: true }
    ).lean();

    cache.clear();
    return sendSuccess(res, updated);
  } catch (err) {
    return next(err);
  }
}
