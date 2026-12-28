import { Skill } from "../models/Skill.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getSkills(req, res, next) {
  try {
    const category =
      typeof req.query.category === "string" ? req.query.category.trim() : "";
    const cacheKey = `public:skills:cat=${category.toLowerCase()}`;

    const skills = await cache.getOrSet(cacheKey, async () => {
      const filter = {};
      if (category) {
        filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
      }
      return Skill.find(filter).sort({ order: 1, createdAt: 1 }).lean();
    });

    return sendSuccess(res, skills);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminSkills(_req, res, next) {
  try {
    const skills = await Skill.find().sort({ order: 1, createdAt: 1 }).lean();
    return sendSuccess(res, skills);
  } catch (err) {
    return next(err);
  }
}

export async function createSkill(req, res, next) {
  try {
    const skill = await Skill.create(req.body);
    cache.clear();
    return sendSuccess(res, skill, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateSkill(req, res, next) {
  try {
    const skill = await Skill.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!skill) {
      return next(new AppError("Skill not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, skill);
  } catch (err) {
    return next(err);
  }
}

export async function deleteSkill(req, res, next) {
  try {
    const skill = await Skill.findByIdAndDelete(req.params.id).lean();

    if (!skill) {
      return next(new AppError("Skill not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: skill._id });
  } catch (err) {
    return next(err);
  }
}
