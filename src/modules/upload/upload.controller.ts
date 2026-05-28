import { Request, Response, NextFunction } from "express";
import { UploadService } from "./upload.service";
import { UserRepository } from "../users/user.repository";

export class UploadController {
  constructor(
    private readonly uploadService = new UploadService(),
    private readonly userRepository = new UserRepository()
  ) {}

  uploadAvatar = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const currentUser = await this.userRepository.findById((req as any).user!.id);

      const uploaded = await this.uploadService.uploadAvatar((req as any).file);

      const updatedUser = await this.userRepository.updateAvatar(
        (req as any).user!.id,
        uploaded.secure_url,
        uploaded.public_id
      );

      if (currentUser?.avatar_public_id) {
        await this.uploadService.deleteFile(currentUser.avatar_public_id);
      }

      res.json({
        success: true,
        data: updatedUser
      });
    } catch (error) {
      next(error);
    }
  };
}