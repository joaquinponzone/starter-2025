import { db } from "./index";
import { users } from "./schema";
import bcrypt from "bcrypt";

async function seed() {
  try {
    const now = new Date().toISOString();

    // Create one test user
    const hashedPassword = await bcrypt.hash("testpassword", 10);
    const [user] = await db
      .insert(users)
      .values({
        email: "test@example.com",
        password: hashedPassword,
        nickname: "TestUser",
        is_verified: 1,
        created_at: now,
        updated_at: now,
      })
      .returning({ id: users.id });

    // Starter seed completed

    console.log("Seed data inserted successfully");
  } catch (error) {
    console.error("Error seeding data:", error);
  }
}

seed();
