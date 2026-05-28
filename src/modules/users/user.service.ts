import { AppError } from "../../common/errors/AppError";
import { UploadService } from "../upload/upload.service";
import { UserRepository } from "./user.repository";

export class UserService {
  constructor(
    private readonly userRepository = new UserRepository(),
    private readonly uploadService = new UploadService()
  ) {}

  async getMe(userId: string) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    return user;
  }

  async deleteAccountByAdmin(userId: string) {
    const user = await this.userRepository.findById(userId);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    const deletedUser = await this.userRepository.deleteById(userId);

    if (user.avatar_public_id) {
      await this.uploadService.deleteFile(user.avatar_public_id);
    }

    return deletedUser;
  }
}