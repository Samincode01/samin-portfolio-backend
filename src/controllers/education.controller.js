import { Education } from "../models/Education.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

const PUBLIC_EDUCATION_CACHE_KEY = "public:education";

export async function getEducation(_req, res, next) {
  try {
    const education = await cache.getOrSet(
      PUBLIC_EDUCATION_CACHE_KEY,
      async () => {
        return Education.find({ isVisible: { $ne: false } })
          .sort({ order: 1, createdAt: -1 })
          .lean();
      }
    );

    return sendSuccess(res, education);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminEducation(_req, res, next) {
  try {
    const education = await Education.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return sendSuccess(res, education);
  } catch (err) {
    return next(err);
  }
}

export async function createEducation(req, res, next) {
  try {
    const item = await Education.create(req.body);
    cache.clear();
    return sendSuccess(res, item, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateEducation(req, res, next) {
  try {
    const item = await Education.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!item) {
      return next(new AppError("Education entry not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, item);
  } catch (err) {
    return next(err);
  }
}

export async function deleteEducation(req, res, next) {
  try {
    const item = await Education.findByIdAndDelete(req.params.id).lean();

    if (!item) {
      return next(new AppError("Education entry not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: item._id });
  } catch (err) {
    return next(err);
  }
}
