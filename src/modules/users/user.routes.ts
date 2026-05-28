import { Router } from "express";
import { UserController } from "./user.controller";
import { AuthMiddleware } from "../../common/middlewares/auth.middleware";
import { AdminMiddleware } from "../../common/middlewares/admin.middleware";

export class UserRoutes {
  public readonly router = Router();
  private readonly controller = new UserController();

  constructor() {
    this.routes();
  }

  private routes(): void {
    this.router.get(
      "/me",
      AuthMiddleware.authenticate,
      this.controller.me
    );

    this.router.delete(
      "/:id",
      AuthMiddleware.authenticate,
      AdminMiddleware.onlyAdmin,
      this.controller.deleteAccountByAdmin
    );
  }
}