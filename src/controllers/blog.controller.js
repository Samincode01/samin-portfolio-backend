import { Blog, slugify } from "../models/Blog.js";
import { isRequestAdmin } from "../middleware/requireAdmin.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

async function generateUniqueSlug(title) {
  const base = slugify(title) || `post-${Date.now()}`;
  let candidate = base;
  let counter = 2;

  while (await Blog.exists({ slug: candidate })) {
    candidate = `${base}-${counter}`;
    counter += 1;
  }

  return candidate;
}

export async function getBlogs(req, res, next) {
  try {
    const wantAll = String(req.query.all || "").toLowerCase() === "true";

    if (wantAll && (await isRequestAdmin(req))) {
      const blogs = await Blog.find()
        .sort({ publishedAt: -1, createdAt: -1 })
        .lean();
      return sendSuccess(res, blogs);
    }

    const blogs = await cache.getOrSet("public:blogs:published", async () => {
      return Blog.find({ isPublished: true })
        .sort({ publishedAt: -1, createdAt: -1 })
        .lean();
    });

    return sendSuccess(res, blogs);
  } catch (err) {
    return next(err);
  }
}

export async function getBlogBySlug(req, res, next) {
  try {
    const slug = String(req.params.slug || "").trim().toLowerCase();
    if (!slug) {
      return next(new AppError("Blog slug is required.", 400));
    }

    const cacheKey = `public:blogs:slug:${slug}`;
    const cached = cache.get(cacheKey);
    if (cached) {
      return sendSuccess(res, cached);
    }

    const blog = await Blog.findOne({ slug }).lean();
    if (!blog) {
      return next(new AppError("Blog post not found.", 404));
    }

    if (!blog.isPublished) {
      const admin = await isRequestAdmin(req);
      if (!admin) {
        return next(new AppError("Blog post not found.", 404));
      }
      return sendSuccess(res, blog);
    }

    cache.set(cacheKey, blog);
    return sendSuccess(res, blog);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminBlogs(_req, res, next) {
  try {
    const blogs = await Blog.find()
      .sort({ publishedAt: -1, createdAt: -1 })
      .lean();
    return sendSuccess(res, blogs);
  } catch (err) {
    return next(err);
  }
}

export async function createBlog(req, res, next) {
  try {
    const payload = { ...req.body };

    if (!payload.slug) {
      payload.slug = await generateUniqueSlug(payload.title);
    }

    const blog = await Blog.create(payload);
    cache.clear();
    return sendSuccess(res, blog, 201);
  } catch (err) {
    return next(err);
  }
}

export async function updateBlog(req, res, next) {
  try {
    const payload = { ...req.body };
    if (payload.slug) {
      payload.slug = slugify(payload.slug);
    }

    const blog = await Blog.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true,
    }).lean();

    if (!blog) {
      return next(new AppError("Blog post not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, blog);
  } catch (err) {
    return next(err);
  }
}

export async function deleteBlog(req, res, next) {
  try {
    const blog = await Blog.findByIdAndDelete(req.params.id).lean();

    if (!blog) {
      return next(new AppError("Blog post not found.", 404));
    }

    cache.clear();
    return sendSuccess(res, { deletedId: blog._id });
  } catch (err) {
    return next(err);
  }
}
