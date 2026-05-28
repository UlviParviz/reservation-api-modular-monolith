import { createClient } from "redis";
import { Env } from "./env";

export class RedisClient {
  private static client = createClient({
    url: Env.REDIS_URL
  });

  static async connect(): Promise<void> {
    if (!this.client.isOpen) {
      await this.client.connect();
    }
  }

  static getClient() {
    return this.client;
  }
}