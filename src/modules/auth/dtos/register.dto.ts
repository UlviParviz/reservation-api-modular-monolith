import { z } from "zod";

export const RegisterDtoSchema = z.object({
  name: z.string().min(2).max(100),
  email: z.string().email().toLowerCase(),
  password: z.string().min(6).max(50)
});

export type RegisterDto = z.infer<typeof RegisterDtoSchema>;