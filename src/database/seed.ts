import bcrypt from "bcrypt";
import { Database } from "../config/database";
import { Env } from "../config/env";

async function seed() {
  Env.validate();

  const db = Database.getPool();

  const adminPassword = await bcrypt.hash("admin123", 10);

  await db.query(
    `
    INSERT INTO users (name, email, password, role)
    VALUES ($1, $2, $3, $4)
    ON CONFLICT (email) DO NOTHING
    `,
    ["Admin", "admin@gmail.com", adminPassword, "admin"]
  );

  for (let i = 1; i <= 20; i++) {
    await db.query(
      `
      INSERT INTO seats (seat_number)
      VALUES ($1)
      ON CONFLICT (seat_number) DO NOTHING
      `,
      [`A-${i}`]
    );
  }

  console.log("Seed completed");

  await db.end();
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});