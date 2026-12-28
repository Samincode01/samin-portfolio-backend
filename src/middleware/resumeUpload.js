import multer from "multer";
import { AppError } from "../utils/apiResponse.js";

const MAX_RESUME_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_RESUME_SIZE_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const isPdfMime = file.mimetype === "application/pdf";
    const isPdfExt = /\.pdf$/i.test(file.originalname || "");

    if (!isPdfMime || !isPdfExt) {
      return cb(new AppError("Only PDF files (.pdf) are allowed.", 400));
    }

    return cb(null, true);
  },
});

const multerHandler = upload.fields([
  { name: "resume", maxCount: 1 },
  { name: "file", maxCount: 1 },
]);

export function resumeUploadMiddleware(req, res, next) {
  multerHandler(req, res, (err) => {
    if (!err) return next();

    if (err instanceof multer.MulterError) {
      if (err.code === "LIMIT_FILE_SIZE") {
        return next(
          new AppError("Resume file size must not exceed 5MB.", 400)
        );
      }
      return next(new AppError(`Upload error: ${err.message}`, 400));
    }

    return next(err);
  });
}
