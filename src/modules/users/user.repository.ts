import { Pool } from "pg";
import { Database } from "../../config/database";

export class UserRepository {
  private readonly db: Pool = Database.getPool();

  async findById(id: string) {
    const result = await this.db.query(
      `
      SELECT id, name, email, role, avatar_url, avatar_public_id, created_at
      FROM users
      WHERE id = $1
      `,
      [id]
    );

    return result.rows[0];
  }

  async deleteById(id: string) {
    const result = await this.db.query(
      `
      DELETE FROM users
      WHERE id = $1
      RETURNING id, name, email, role
      `,
      [id]
    );

    return result.rows[0];
  }

  async updateAvatar(userId: string, avatarUrl: string, publicId: string) {
    const result = await this.db.query(
      `
      UPDATE users
      SET avatar_url = $1, avatar_public_id = $2
      WHERE id = $3
      RETURNING id, name, email, role, avatar_url, created_at
      `,
      [avatarUrl, publicId, userId]
    );

    return result.rows[0];
  }
}