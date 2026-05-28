import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import { AuthRoutes } from "./modules/auth/auth.routes";
import { UserRoutes } from "./modules/users/user.routes";
import { SeatRoutes } from "./modules/seats/seat.routes";
import { ReservationRoutes } from "./modules/reservations/reservation.routes";
import { UploadRoutes } from "./modules/upload/upload.routes";
import { ErrorHandler } from "./common/errors/errorHandler";

export class App {
  public readonly app = express();

  constructor() {
    this.middlewares();
    this.routes();
    this.errorHandler();
  }

  private middlewares(): void {
    this.app.use(
      cors({
        origin: true,
        credentials: true
      })
    );

    this.app.use(express.json());
    this.app.use(cookieParser());
  }

  private routes(): void {
    this.app.get("/health", (req, res) => {
      res.json({
        success: true,
        message: "API is running"
      });
    });

    this.app.use("/api/auth", new AuthRoutes().router);
    this.app.use("/api/users", new UserRoutes().router);
    this.app.use("/api/seats", new SeatRoutes().router);
    this.app.use("/api/reservations", new ReservationRoutes().router);
    this.app.use("/api/upload", new UploadRoutes().router);
  }

  private errorHandler(): void {
    this.app.use(ErrorHandler.handle);
  }
}