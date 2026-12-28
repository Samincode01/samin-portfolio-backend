import { Project } from "../models/Project.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export async function getProjects(req, res, next) {
  try {
    const category =
      typeof req.query.category === "string" ? req.query.category.trim() : "";
    const featured =
      typeof req.query.featured === "string"
        ? req.query.featured.trim().toLowerCase()
        : "";

    const cacheKey = `public:projects:cat=${category.toLowerCase()}:feat=${featured}`;

    const projects = await cache.getOrSet(cacheKey, async () => {
      const filter = {};

      if (category) {
        filter.category = new RegExp(`^${escapeRegex(category)}$`, "i");
      }

      if (featured === "true") {
        filter.isFeatured = true;
      } else if (featured === "false") {
        filter.isFeatured = false;
      }

      return Project.find(filter).sort({ order: 1, createdAt: -1 }).lean();
    });

    return sendSuccess(res, projects);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminProjects(_req, res, next) {
  try {
    const projects = await Project.find().sort({ order: 1, createdAt: -1 }).lean();
    return sendSuccess(res, projects);
  } catch (err) {
    return next(err);
  }
}

export async function createProject(req, res, next) {
  try {
    const project = await Project.create(req.body);
    cache.clear();
    return sendSuccess(res, project, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateProject(req, res, next) {
  try {
    const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    }).lean();

    if (!project) {
      return next(new AppError("Project not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, project);
  } catch (err) {
    return next(err);
  }
}

export async function deleteProject(req, res, next) {
  try {
    const project = await Project.findByIdAndDelete(req.params.id).lean();

    if (!project) {
      return next(new AppError("Project not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: project._id });
  } catch (err) {
    return next(err);
  }
}
