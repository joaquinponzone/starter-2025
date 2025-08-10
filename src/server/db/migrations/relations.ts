import { relations } from "drizzle-orm/relations";
import { users } from "./schema";

// Minimal example relations: keep only users (none)
export const usersRelations = relations(users, () => ({}));