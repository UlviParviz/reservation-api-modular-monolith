import { Router } from "express";
import { AuthController } from "./auth.controller";
import { ValidateMiddleware } from "../../common/middlewares/validate.middleware";
import { RegisterDtoSchema } from "./dtos/register.dto";
import { LoginDtoSchema } from "./dtos/login.dto";
import { AuthMiddleware } from "../../common/middlewares/auth.middleware";

export class AuthRoutes {
  public readonly router = Router();
  private readonly controller = new AuthController();

  constructor() {
    this.routes();
  }

  private routes(): void {
    this.router.post(
      "/register",
      ValidateMiddleware.validate(RegisterDtoSchema),
      this.controller.register
    );

    this.router.post(
      "/login",
      ValidateMiddleware.validate(LoginDtoSchema),
      this.controller.login
    );

    this.router.post(
      "/logout",
      AuthMiddleware.authenticate,
      this.controller.logout
    );
  }
}