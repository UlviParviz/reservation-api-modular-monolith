import { Database } from "../../config/database";
import { AppError } from "../../common/errors/AppError";
import { CreateReservationDto } from "./dtos/create-reservation.dto";
import { ReservationRepository } from "./reservation.repository";

export class ReservationService {
  private readonly db = Database.getPool();

  constructor(
    private readonly reservationRepository = new ReservationRepository()
  ) {}

  async reserveSeat(userId: string, dto: CreateReservationDto) {
    const client = await this.db.connect();

    try {
      await client.query("BEGIN");

      const seat = await this.reservationRepository.findSeatForUpdate(
        client,
        dto.seatId
      );

      if (!seat) {
        throw new AppError(404, "Seat not found");
      }

      if (seat.is_reserved) {
        throw new AppError(409, "Seat already reserved");
      }

      await this.reservationRepository.markSeatReserved(client, dto.seatId);

      const reservation = await this.reservationRepository.createReservation(
        client,
        userId,
        dto.seatId
      );

      await client.query("COMMIT");

      return reservation;
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    } finally {
      client.release();
    }
  }

  async myReservations(userId: string) {
    const client = await this.db.connect();

    try {
      return await this.reservationRepository.findByUserId(client, userId);
    } finally {
      client.release();
    }
  }
}