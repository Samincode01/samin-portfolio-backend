import { Service } from "../models/Service.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

export async function getAdminServices(_req, res, next) {
  try {
    const services = await Service.find().sort({ order: 1, createdAt: 1 }).lean();
    return sendSuccess(res, services);
  } catch (err) {
    return next(err);
  }
}

export async function createService(req, res, next) {
  try {
    const service = await Service.create(req.body);
    cache.clear();
    return sendSuccess(res, service, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateService(req, res, next) {
  try {
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!service) {
      return next(new AppError("Service not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, service);
  } catch (err) {
    return next(err);
  }
}

export async function deleteService(req, res, next) {
  try {
    const service = await Service.findByIdAndDelete(req.params.id).lean();

    if (!service) {
      return next(new AppError("Service not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: service._id });
  } catch (err) {
    return next(err);
  }
}
