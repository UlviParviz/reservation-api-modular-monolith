import { Pool } from "pg";
import { Env } from "./env";

export class Database {
  private static pool: Pool;

  static getPool(): Pool {
    if (!this.pool) {
      this.pool = new Pool({
        connectionString: Env.DATABASE_URL,
        ssl: Env.isProduction ? { rejectUnauthorized: false } : false
      });
    }

    return this.pool;
  }
}