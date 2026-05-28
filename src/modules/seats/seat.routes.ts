import { Router } from "express";
import { SeatController } from "./seat.controller";
import { ValidateMiddleware } from "../../common/middlewares/validate.middleware";
import { CreateSeatDtoSchema } from "./dtos/create-seat.dto";
import { AuthMiddleware } from "../../common/middlewares/auth.middleware";
import { AdminMiddleware } from "../../common/middlewares/admin.middleware";

export class SeatRoutes {
  public readonly router = Router();
  private readonly controller = new SeatController();

  constructor() {
    this.routes();
  }

  private routes(): void {
    this.router.get("/", this.controller.findAll);

    this.router.post(
      "/",
      AuthMiddleware.authenticate,
      AdminMiddleware.onlyAdmin,
      ValidateMiddleware.validate(CreateSeatDtoSchema),
      this.controller.create
    );
  }
}