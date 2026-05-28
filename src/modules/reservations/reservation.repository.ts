import { PoolClient } from "pg";

export class ReservationRepository {
  async findSeatForUpdate(client: PoolClient, seatId: string) {
    const result = await client.query(
      `
      SELECT *
      FROM seats
      WHERE id = $1
      FOR UPDATE
      `,
      [seatId]
    );

    return result.rows[0];
  }

  async markSeatReserved(client: PoolClient, seatId: string) {
    await client.query(
      `
      UPDATE seats
      SET is_reserved = true
      WHERE id = $1
      `,
      [seatId]
    );
  }

  async createReservation(client: PoolClient, userId: string, seatId: string) {
    const result = await client.query(
      `
      INSERT INTO reservations (user_id, seat_id)
      VALUES ($1, $2)
      RETURNING *
      `,
      [userId, seatId]
    );

    return result.rows[0];
  }

  async findByUserId(client: PoolClient, userId: string) {
    const result = await client.query(
      `
      SELECT r.*, s.seat_number
      FROM reservations r
      JOIN seats s ON s.id = r.seat_id
      WHERE r.user_id = $1
      ORDER BY r.created_at DESC
      `,
      [userId]
    );

    return result.rows;
  }
}