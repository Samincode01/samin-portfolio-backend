import { WhyWorkWithMe } from "../models/WhyWorkWithMe.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

export async function getAdminWhyWorkWithMe(_req, res, next) {
  try {
    const items = await WhyWorkWithMe.find().sort({ order: 1, createdAt: 1 }).lean();
    return sendSuccess(res, items);
  } catch (err) {
    return next(err);
  }
}

export async function createWhyWorkWithMe(req, res, next) {
  try {
    const item = await WhyWorkWithMe.create(req.body);
    cache.clear();
    return sendSuccess(res, item, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateWhyWorkWithMe(req, res, next) {
  try {
    const item = await WhyWorkWithMe.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!item) {
      return next(new AppError("WhyWorkWithMe item not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, item);
  } catch (err) {
    return next(err);
  }
}

export async function deleteWhyWorkWithMe(req, res, next) {
  try {
    const item = await WhyWorkWithMe.findByIdAndDelete(req.params.id).lean();

    if (!item) {
      return next(new AppError("WhyWorkWithMe item not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: item._id });
  } catch (err) {
    return next(err);
  }
}
