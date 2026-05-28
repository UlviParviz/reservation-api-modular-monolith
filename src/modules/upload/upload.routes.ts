import { Router } from "express";
import { UploadController } from "./upload.controller";
import { AuthMiddleware } from "../../common/middlewares/auth.middleware";
import { UploadMiddleware } from "../../common/middlewares/upload.middleware";

export class UploadRoutes {
  public readonly router = Router();
  private readonly controller = new UploadController();

  constructor() {
    this.routes();
  }

  private routes(): void {
    this.router.post(
      "/avatar",
      AuthMiddleware.authenticate,
      UploadMiddleware.upload.single("avatar"),
      this.controller.uploadAvatar
    );
  }
}