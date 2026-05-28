import { Request, Response, NextFunction } from "express";
import { AuthService } from "./auth.service";
import { RegisterDto } from "./dtos/register.dto";
import { LoginDto } from "./dtos/login.dto";
import { Env } from "../../config/env";

export class AuthController {
  constructor(private readonly authService = new AuthService()) {}

  register = async (
    req: Request<{}, {}, RegisterDto>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const user = await this.authService.register(req.body);

      res.status(201).json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  };

  login = async (
    req: Request<{}, {}, LoginDto>,
    res: Response,
    next: NextFunction
  ) => {
    try {
      const result = await this.authService.login(req.body);

      res.cookie("token", result.token, {
        httpOnly: true,
        secure: Env.isProduction,
        sameSite: "lax",
        maxAge: Env.COOKIE_EXPIRES_IN_MS,
        expires: new Date(Date.now() + Env.COOKIE_EXPIRES_IN_MS)
      });

      res.json({
        success: true,
        data: result
      });
    } catch (error) {
      next(error);
    }
  };

  logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token =
        req.cookies?.token || req.headers.authorization?.split(" ")[1];

      await this.authService.logout(token);

      res.clearCookie("token", {
        httpOnly: true,
        secure: Env.isProduction,
        sameSite: "lax"
      });

      res.json({
        success: true,
        message: "Logged out successfully"
      });
    } catch (error) {
      next(error);
    }
  };
}