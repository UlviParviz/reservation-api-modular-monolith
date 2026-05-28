import { Request, Response, NextFunction } from "express";

export class AdminMiddleware {
  static onlyAdmin(req: Request, res: Response, next: NextFunction) {
    if ((req as any).user?.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Admin only"
      });
    }

    next();
  }
}