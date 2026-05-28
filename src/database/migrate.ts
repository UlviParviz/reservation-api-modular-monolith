import fs from "fs";
import path from "path";
import { Database } from "../config/database";
import { Env } from "../config/env";

async function migrate() {
  Env.validate();

  const db = Database.getPool();

  const migrationPath = path.join(
    __dirname,
    "migrations",
    "001_init.sql"
  );

  const sql = fs.readFileSync(migrationPath, "utf-8");

  await db.query(sql);

  console.log("Migration completed");

  await db.end();
}

migrate().catch((error) => {
  console.error(error);
  process.exit(1);
});