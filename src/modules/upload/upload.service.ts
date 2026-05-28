import { UploadApiResponse } from "cloudinary";
import { CloudinaryConfig } from "../../config/cloudinary";
import { AppError } from "../../common/errors/AppError";

type UploadedFile = {
  buffer: Buffer;
  mimetype: string;
  originalname: string;
};

export class UploadService {
  async uploadAvatar(file?: UploadedFile): Promise<UploadApiResponse> {
    if (!file) {
      throw new AppError(400, "Avatar file is required");
    }

    return new Promise((resolve, reject) => {
      const cloudinary = CloudinaryConfig.getInstance();

      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "reservation-system/avatars",
          resource_type: "image"
        },
        (error, result) => {
          if (error || !result) return reject(error);
          resolve(result);
        }
      );

      stream.end(file.buffer);
    });
  }

  async deleteFile(publicId?: string | null): Promise<void> {
    if (!publicId) return;

    const cloudinary = CloudinaryConfig.getInstance();

    await cloudinary.uploader.destroy(publicId, {
      resource_type: "image"
    });
  }
}