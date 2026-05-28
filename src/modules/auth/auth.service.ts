import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import { AuthRepository } from "./auth.repository";
import { RegisterDto } from "./dtos/register.dto";
import { LoginDto } from "./dtos/login.dto";
import { AppError } from "../../common/errors/AppError";
import { Env } from "../../config/env";
import { RedisClient } from "../../config/redis";

export class AuthService {
  constructor(private readonly authRepository = new AuthRepository()) {}

  async register(dto: RegisterDto) {
    const exists = await this.authRepository.findByEmail(dto.email);

    if (exists) {
      throw new AppError(409, "Email already exists");
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.authRepository.createUser(
      dto.name,
      dto.email,
      hashedPassword
    );
  }

  async login(dto: LoginDto) {
    const user = await this.authRepository.findByEmail(dto.email);

    if (!user) {
      throw new AppError(401, "Invalid credentials");
    }

    const isPasswordMatch = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordMatch) {
      throw new AppError(401, "Invalid credentials");
    }

    const signOptions: SignOptions = {
      expiresIn: Env.JWT_EXPIRES_IN as SignOptions["expiresIn"]
    };

    const token = jwt.sign(
      {
        id: user.id,
        role: user.role
      },
      Env.JWT_SECRET as string,
      signOptions
    );

    return {
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatarUrl: user.avatar_url
      }
    };
  }

  async logout(token?: string) {
    if (!token) {
      throw new AppError(400, "Token is required");
    }

    const redis = RedisClient.getClient();

    await redis.set(`blacklist:${token}`, "true", {
      EX: Env.COOKIE_EXPIRES_IN_SECONDS
    });
  }
}