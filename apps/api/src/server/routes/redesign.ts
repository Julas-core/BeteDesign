import {
  EXPORT_FORMATS,
  RedesignRequest,
  RedesignResult,
  ROOM_STYLE_IDS,
  SUPPORTED_IMAGE_MIME_TYPES
} from "@bete/shared";
import { randomUUID } from "node:crypto";
import { Router } from "express";
import { z } from "zod";

import { analyzeRoomScene } from "../services/room-analysis";
import { buildPromptSummary, buildSuggestions } from "../services/redesign-planner";

const redesignRequestSchema = z.object({
  sourceAssets: z
    .array(
      z.object({
        tempAssetId: z.string().min(1),
        fileName: z.string().min(1),
        mimeType: z.enum(SUPPORTED_IMAGE_MIME_TYPES),
        sizeBytes: z.number().int().positive()
      })
    )
    .min(1, "Upload at least one room image."),
  style: z.enum(ROOM_STYLE_IDS),
  customPrompt: z.string().trim().max(500).optional(),
  exportFormat: z.enum(EXPORT_FORMATS)
});

export const redesignRouter = Router();

redesignRouter.post("/", async (request, response) => {
  const payload: RedesignRequest = redesignRequestSchema.parse(request.body);

  const analysis = analyzeRoomScene(payload.sourceAssets);
  const promptSummary = buildPromptSummary(payload, analysis);
  const result: RedesignResult = {
    requestId: randomUUID(),
    status: "planned",
    style: payload.style,
    analysis,
    promptSummary,
    previewUrl: null,
    suggestions: buildSuggestions(payload.style, analysis.furniture),
    exportFormat: payload.exportFormat
  };

  response.status(202).json({
    result,
    note: "The request contract is live. Hook the AI provider into this route next to return a completed redesign asset."
  });
});
