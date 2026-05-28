import { Router } from "express";
import { ReservationController } from "./reservation.controller";
import { AuthMiddleware } from "../../common/middlewares/auth.middleware";
import { ValidateMiddleware } from "../../common/middlewares/validate.middleware";
import { CreateReservationDtoSchema } from "./dtos/create-reservation.dto";

export class ReservationRoutes {
  public readonly router = Router();
  private readonly controller = new ReservationController();

  constructor() {
    this.routes();
  }

  private routes(): void {
    this.router.post(
      "/",
      AuthMiddleware.authenticate,
      ValidateMiddleware.validate(CreateReservationDtoSchema),
      this.controller.reserveSeat
    );

    this.router.get(
      "/me",
      AuthMiddleware.authenticate,
      this.controller.myReservations
    );
  }
}