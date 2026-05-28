import { Pool } from "pg";
import { Database } from "../../config/database";

export class SeatRepository {
  private readonly db: Pool = Database.getPool();

  async create(seatNumber: string) {
    const result = await this.db.query(
      `
      INSERT INTO seats (seat_number)
      VALUES ($1)
      RETURNING *
      `,
      [seatNumber]
    );

    return result.rows[0];
  }

  async findAll() {
    const result = await this.db.query(
      `
      SELECT *
      FROM seats
      ORDER BY seat_number ASC
      `
    );

    return result.rows;
  }
}