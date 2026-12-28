import { ResumeFile } from "../models/ResumeFile.js";
import { SiteContent } from "../models/SiteContent.js";
import { cache } from "../utils/cache.js";
import { AppError, sendSuccess } from "../utils/apiResponse.js";

function sanitizeFileName(rawName) {
  const base = String(rawName || "resume.pdf")
    .replace(/[/\\]/g, "_")
    .replace(/[\r\n"]/g, "")
    .trim();

  if (!base) return "resume.pdf";
  return /\.pdf$/i.test(base) ? base : `${base}.pdf`;
}

export async function uploadResume(req, res, next) {
  try {
    const file = req.files?.resume?.[0] || req.files?.file?.[0] || req.file;

    if (!file || !file.buffer) {
      return next(
        new AppError(
          "No PDF file uploaded. Send the file in the 'resume' (or 'file') form field.",
          400
        )
      );
    }

    // Verify PDF magic header (%PDF-)
    const header = file.buffer.subarray(0, 5).toString("ascii");
    if (header !== "%PDF-") {
      return next(
        new AppError("Uploaded file is not a valid PDF document.", 400)
      );
    }

    const fileName = sanitizeFileName(file.originalname);
    const updatedAt = new Date();

    const saved = await ResumeFile.findOneAndUpdate(
      { singletonKey: "resume_file" },
      {
        $set: {
          fileName,
          contentType: "application/pdf",
          size: file.size,
          data: file.buffer,
          updatedAt,
        },
      },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    )
      .select("-data")
      .lean();

    await SiteContent.findOneAndUpdate(
      {},
      {
        $set: {
          resumeUrl: "/api/resume",
          resumeFileName: saved.fileName,
        },
      }
    );

    cache.clear();

    return sendSuccess(
      res,
      {
        resumeUrl: "/api/resume",
        resumeFileName: saved.fileName,
        size: saved.size,
        updatedAt: saved.updatedAt,
      },
      201
    );
  } catch (err) {
    return next(err);
  }
}

export async function getResume(req, res, next) {
  try {
    const doc = await ResumeFile.findOne({
      singletonKey: "resume_file",
    }).lean();

    if (!doc || !doc.data) {
      return next(new AppError("No resume PDF has been uploaded yet.", 404));
    }

    const pdfBuffer = Buffer.isBuffer(doc.data)
      ? doc.data
      : Buffer.from(doc.data.buffer || doc.data);

    const safeName = sanitizeFileName(doc.fileName);
    const isDownload =
      req.query.download === "1" || req.query.download === "true";
    const disposition = isDownload ? "attachment" : "inline";

    res.setHeader("Content-Type", doc.contentType || "application/pdf");
    res.setHeader("Content-Length", String(pdfBuffer.length));
    res.setHeader(
      "Content-Disposition",
      `${disposition}; filename="${safeName}"`
    );
    res.setHeader("Cache-Control", "no-cache");

    return res.status(200).send(pdfBuffer);
  } catch (err) {
    return next(err);
  }
}

export async function getAdminResumeInfo(_req, res, next) {
  try {
    const [resumeDoc, siteContent] = await Promise.all([
      ResumeFile.findOne({ singletonKey: "resume_file" })
        .select("-data")
        .lean(),
      SiteContent.findOne()
        .select("resumeUrl resumeFileName updatedAt")
        .lean(),
    ]);

    const resumeUrl =
      siteContent?.resumeUrl || (resumeDoc ? "/api/resume" : "");
    const isUploaded =
      Boolean(resumeDoc) &&
      (resumeUrl === "/api/resume" || resumeUrl.endsWith("/api/resume"));

    let source = "local";
    if (isUploaded) {
      source = "uploaded";
    } else if (/^https?:\/\//i.test(resumeUrl)) {
      source = "external";
    }

    const fileName =
      siteContent?.resumeFileName ||
      resumeDoc?.fileName ||
      (resumeUrl ? resumeUrl.split("/").pop() || "" : "");

    return sendSuccess(res, {
      fileName,
      resumeUrl,
      size: isUploaded ? resumeDoc.size : null,
      updatedAt: isUploaded
        ? resumeDoc.updatedAt
        : siteContent?.updatedAt || null,
      source,
    });
  } catch (err) {
    return next(err);
  }
}
