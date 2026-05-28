import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";
import { Env } from "../../config/env";
import { RedisClient } from "../../config/redis";

type JwtPayload = {
  id: string;
  role: "user" | "admin";
};

export class AuthMiddleware {
  static async authenticate(req: Request, res: Response, next: NextFunction) {
    try {
      const token =
        req.cookies?.token || req.headers.authorization?.split(" ")[1];

      if (!token) {
        return res.status(401).json({
          success: false,
          message: "Unauthorized"
        });
      }

      const redis = RedisClient.getClient();
      const isBlacklisted = await redis.get(`blacklist:${token}`);

      if (isBlacklisted) {
        return res.status(401).json({
          success: false,
          message: "Token expired or logged out"
        });
      }

      const decoded = jwt.verify(token, Env.JWT_SECRET as string) as JwtPayload;

      (req as any).user = {
        id: decoded.id,
        role: decoded.role
      };

      next();
    } catch {
      return res.status(401).json({
        success: false,
        message: "Unauthorized"
      });
    }
  }
}