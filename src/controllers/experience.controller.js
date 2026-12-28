import { Experience } from "../models/Experience.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

const PUBLIC_EXPERIENCES_CACHE_KEY = "public:experiences";

export async function getExperiences(_req, res, next) {
  try {
    const experiences = await cache.getOrSet(
      PUBLIC_EXPERIENCES_CACHE_KEY,
      async () => {
        return Experience.find({ isVisible: { $ne: false } })
          .sort({ order: 1, createdAt: -1 })
          .lean();
      }
    );

    return sendSuccess(res, experiences);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminExperiences(_req, res, next) {
  try {
    const experiences = await Experience.find()
      .sort({ order: 1, createdAt: -1 })
      .lean();
    return sendSuccess(res, experiences);
  } catch (err) {
    return next(err);
  }
}

export async function createExperience(req, res, next) {
  try {
    const experience = await Experience.create(req.body);
    cache.clear();
    return sendSuccess(res, experience, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateExperience(req, res, next) {
  try {
    const experience = await Experience.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    ).lean();

    if (!experience) {
      return next(new AppError("Experience entry not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, experience);
  } catch (err) {
    return next(err);
  }
}

export async function deleteExperience(req, res, next) {
  try {
    const experience = await Experience.findByIdAndDelete(req.params.id).lean();

    if (!experience) {
      return next(new AppError("Experience entry not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: experience._id });
  } catch (err) {
    return next(err);
  }
}
