import { Env } from "./config/env";
import { App } from "./app";
import { RedisClient } from "./config/redis";
import { CloudinaryConfig } from "./config/cloudinary";

class Server {
  static async start(): Promise<void> {
    Env.validate();

    CloudinaryConfig.init();
    await RedisClient.connect();

    const app = new App().app;

    app.listen(Env.PORT, () => {
      console.log(`Server running on port ${Env.PORT}`);
      console.log(`Environment: ${Env.NODE_ENV}`);
    });
  }
}

Server.start();