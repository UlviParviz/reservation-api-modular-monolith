import dotenv from "dotenv";

dotenv.config();

export class Env {
  static readonly NODE_ENV = process.env.NODE_ENV || "development";

  static readonly isProduction = Env.NODE_ENV === "production";

  static readonly PORT = Number(process.env.PORT) || 5000;

  static readonly DATABASE_URL = Env.isProduction
    ? process.env.PROD_DATABASE_URL
    : process.env.DEV_DATABASE_URL;

  static readonly REDIS_URL = Env.isProduction
    ? process.env.PROD_REDIS_URL
    : process.env.DEV_REDIS_URL;

  static readonly JWT_SECRET = process.env.JWT_SECRET;

  static readonly JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1d";

  static readonly COOKIE_EXPIRES_IN_DAYS = Number(
    process.env.COOKIE_EXPIRES_IN_DAYS || 1
  );

  static readonly COOKIE_EXPIRES_IN_MS =
    Env.COOKIE_EXPIRES_IN_DAYS * 24 * 60 * 60 * 1000;

  static readonly COOKIE_EXPIRES_IN_SECONDS =
    Env.COOKIE_EXPIRES_IN_DAYS * 24 * 60 * 60;

  static readonly CLOUDINARY_CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME;

  static readonly CLOUDINARY_API_KEY = process.env.CLOUDINARY_API_KEY;

  static readonly CLOUDINARY_API_SECRET = process.env.CLOUDINARY_API_SECRET;

  static validate(): void {
    if (!Env.DATABASE_URL) throw new Error("DATABASE_URL is missing");
    if (!Env.REDIS_URL) throw new Error("REDIS_URL is missing");
    if (!Env.JWT_SECRET) throw new Error("JWT_SECRET is missing");

    if (!Env.COOKIE_EXPIRES_IN_DAYS || Env.COOKIE_EXPIRES_IN_DAYS <= 0) {
      throw new Error("COOKIE_EXPIRES_IN_DAYS must be greater than 0");
    }
  }
}