import { EXPORT_FORMATS, ROOM_STYLES } from "@bete/shared";
import { Router } from "express";

export const stylesRouter = Router();

stylesRouter.get("/", (_request, response) => {
  response.json({
    styles: ROOM_STYLES,
    exportFormats: EXPORT_FORMATS,
    notes: [
      "PNG is the primary MVP export target.",
      "PDF support stays in the contract because it is part of the roadmap."
    ]
  });
});
