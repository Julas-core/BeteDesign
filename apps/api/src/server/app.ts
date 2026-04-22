import cors from "cors";
import express, { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

import { redesignRouter } from "./routes/redesign";
import { stylesRouter } from "./routes/styles";
import { uploadsRouter } from "./routes/uploads";

export function createApp() {
  const app = express();

  app.use(
    cors({
      origin: true,
      credentials: true
    })
  );
  app.use(express.json({ limit: "10mb" }));

  app.get("/api/v1/health", (_request, response) => {
    response.json({
      status: "ok",
      service: "bete-room-redesign-api",
      timestamp: new Date().toISOString()
    });
  });

  app.use("/api/v1/styles", stylesRouter);
  app.use("/api/v1/uploads", uploadsRouter);
  app.use("/api/v1/redesigns", redesignRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

function notFoundHandler(_request: Request, response: Response) {
  response.status(404).json({
    code: "not_found",
    message: "The requested endpoint does not exist.",
    retryable: false
  });
}

function errorHandler(
  error: unknown,
  _request: Request,
  response: Response,
  _next: NextFunction
) {
  if (error instanceof ZodError) {
    return response.status(400).json({
      code: "validation_error",
      message: error.issues.map((issue) => issue.message).join(", "),
      retryable: false
    });
  }

  if (error instanceof Error) {
    return response.status(500).json({
      code: "internal_error",
      message: error.message,
      retryable: true
    });
  }

  return response.status(500).json({
    code: "unknown_error",
    message: "An unexpected error occurred.",
    retryable: true
  });
}

