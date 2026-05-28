import { Request, Response, NextFunction } from "express";
import { SeatService } from "./seat.service";
import { CreateSeatDto } from "./dtos/create-seat.dto";

export class SeatController {
  constructor(private readonly seatService = new SeatService()) {}

  create = async (
    req: Request<{}, {}, CreateSeatDto>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const seat = await this.seatService.create(req.body);

      res.status(201).json({
        success: true,
        data: seat
      });
    } catch (error) {
      next(error);
    }
  };

  findAll = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const seats = await this.seatService.findAll();

      res.json({
        success: true,
        data: seats
      });
    } catch (error) {
      next(error);
    }
  };
}