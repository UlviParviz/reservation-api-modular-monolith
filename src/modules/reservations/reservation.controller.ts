import { Request, Response, NextFunction } from "express";
import { ReservationService } from "./reservation.service";
import { CreateReservationDto } from "./dtos/create-reservation.dto";

export class ReservationController {
  constructor(private readonly reservationService = new ReservationService()) {}

  reserveSeat = async (
    req: Request<{}, {}, CreateReservationDto>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const reservation = await this.reservationService.reserveSeat(
        (req as any).user!.id,
        req.body
      );

      res.status(201).json({
        success: true,
        data: reservation
      });
    } catch (error) {
      next(error);
    }
  };

  myReservations = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const reservations = await this.reservationService.myReservations(
        (req as any).user!.id
      );

      res.json({
        success: true,
        data: reservations
      });
    } catch (error) {
      next(error);
    }
  };
}