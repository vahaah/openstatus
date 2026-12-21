import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

/**
 * `NODE_ENV` and `EMAIL_FROM` are read through this alias rather than as a
 * literal `process.env.*` member access, which some bundlers fold into a
 * build-time string; the alias keeps them runtime values. Self-hosted images
 * bake placeholders at build and override them from `.env.docker` at runtime.
 */
const processEnv: Record<string, string | undefined> = process.env;

export const env = createEnv({
  server: {
    RESEND_API_KEY: z.string().min(1),
    EMAIL_FROM: z.string().optional(),
    NODE_ENV: z.string().prefault("development"),
  },
  runtimeEnv: {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    EMAIL_FROM: processEnv.EMAIL_FROM,
    NODE_ENV: processEnv.NODE_ENV,
  },
});
