import { Pool } from "pg";
import { Database } from "../../config/database";

export class AuthRepository {
  private readonly db: Pool = Database.getPool();

  async findByEmail(email: string) {
    const result = await this.db.query(
      `
      SELECT *
      FROM users
      WHERE email = $1
      `,
      [email]
    );

    return result.rows[0];
  }

  async createUser(name: string, email: string, hashedPassword: string) {
    const result = await this.db.query(
      `
      INSERT INTO users (name, email, password)
      VALUES ($1, $2, $3)
      RETURNING id, name, email, role, avatar_url, created_at
      `,
      [name, email, hashedPassword]
    );

    return result.rows[0];
  }
}