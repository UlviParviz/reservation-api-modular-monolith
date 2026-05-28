import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";

export class UserController {
  constructor(private readonly userService = new UserService()) {}

  me = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.userService.getMe((req as any).user!.id);

      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  };

  deleteAccountByAdmin = async (
    req: Request<{ id: string }>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = await this.userService.deleteAccountByAdmin(req.params.id);

      res.json({
        success: true,
        message: "User deleted successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  };
}