import type { Config } from "drizzle-kit";
import { config as loadEnv } from "dotenv";
import { resolve } from "path";

// Load env for CLI usage (drizzle-kit). Next.js loads .env*. for app runtime, but CLI needs manual loading.
// Load base .env then override with .env.local if present
loadEnv({ path: resolve(process.cwd(), ".env") });
loadEnv({ path: resolve(process.cwd(), ".env.local"), override: true });

// TODO 🚩: Check  why env vars are not being seen from .env file, but are being seen from the .env.local file
// console.log("DATABASE_URL", process.env.DATABASE_URL);
// console.log("DATABASE_AUTH_TOKEN", process.env.DATABASE_AUTH_TOKEN);

// Verify if required environment variables are set
if (!process.env.DATABASE_URL) {
  throw new Error(
    "DATABASE_URL is not set. Add it to .env or .env.local (e.g., DATABASE_URL='libsql://<host>')."
  );
}

export default {
  schema: "./src/server/db/schema.ts",
  out: "./src/server/db/migrations",
  dialect: "turso",
  dbCredentials: {
    url: process.env.TURSO_DATABASE_URL || process.env.DATABASE_URL!,
    authToken: process.env.TURSO_AUTH_TOKEN || process.env.DATABASE_AUTH_TOKEN,
  },
} satisfies Config;
