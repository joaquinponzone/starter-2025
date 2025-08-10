import { sqliteTable, integer, text, uniqueIndex } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

// Minimal example schema used only for reference in migrations folder
export const users = sqliteTable(
  "users",
  {
    id: integer("id").primaryKey({ autoIncrement: true }).notNull(),
    email: text("email").notNull(),
    password: text("password").notNull(),
    nickname: text("nickname").notNull(),
    createdAt: text("created_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
    updatedAt: text("updated_at").default(sql`CURRENT_TIMESTAMP`).notNull(),
    resetToken: text("reset_token"),
    verificationToken: text("verification_token"),
    isVerified: integer("is_verified").default(0).notNull(),
  },
  (table) => ({
    emailUnique: uniqueIndex("users_email_unique").on(table.email),
  })
);