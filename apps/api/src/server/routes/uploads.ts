import {
  MAX_UPLOAD_IMAGES,
  SUPPORTED_IMAGE_MIME_TYPES,
  UploadAsset
} from "@bete/shared";
import { randomUUID } from "node:crypto";
import { Router } from "express";
import multer from "multer";

import { env } from "../../config/env";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: env.MAX_UPLOAD_MB * 1024 * 1024,
    files: MAX_UPLOAD_IMAGES
  },
  fileFilter: (_request, file, callback) => {
    if (SUPPORTED_IMAGE_MIME_TYPES.includes(file.mimetype as UploadAsset["mimeType"])) {
      return callback(null, true);
    }

    return callback(new Error("Only JPG and PNG uploads are supported."));
  }
});

export const uploadsRouter = Router();

uploadsRouter.post("/", upload.array("images", MAX_UPLOAD_IMAGES), (request, response) => {
  const files = request.files as Express.Multer.File[] | undefined;

  if (!files || files.length === 0) {
    return response.status(400).json({
      code: "missing_upload",
      message: "At least one image is required.",
      retryable: false
    });
  }

  const assets: UploadAsset[] = files.map((file) => ({
    tempAssetId: randomUUID(),
    fileName: file.originalname,
    mimeType: file.mimetype as UploadAsset["mimeType"],
    sizeBytes: file.size
  }));

  return response.status(201).json({
    assets,
    note: "This starter validates uploads and returns temporary asset references. Persistent storage is the next integration step."
  });
});
