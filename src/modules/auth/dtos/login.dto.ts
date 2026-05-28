import { z } from "zod";

export const LoginDtoSchema = z.object({
  email: z.string().email().toLowerCase(),
  password: z.string().min(6).max(50)
});

export type LoginDto = z.infer<typeof LoginDtoSchema>;