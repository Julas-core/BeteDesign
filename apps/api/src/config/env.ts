import { DEFAULT_API_PORT } from "@bete/shared";
import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  API_PORT: z.coerce.number().int().positive().default(DEFAULT_API_PORT),
  OPENAI_API_KEY: z.string().trim().optional(),
  DATABASE_URL: z.string().trim().optional(),
  REDIS_URL: z.string().trim().optional(),
  STORAGE_BUCKET: z.string().trim().optional(),
  MAX_UPLOAD_MB: z.coerce.number().positive().default(10)
});

export const env = envSchema.parse({
  NODE_ENV: process.env.NODE_ENV,
  API_PORT: process.env.API_PORT,
  OPENAI_API_KEY: process.env.OPENAI_API_KEY,
  DATABASE_URL: process.env.DATABASE_URL,
  REDIS_URL: process.env.REDIS_URL,
  STORAGE_BUCKET: process.env.STORAGE_BUCKET,
  MAX_UPLOAD_MB: process.env.MAX_UPLOAD_MB
});
