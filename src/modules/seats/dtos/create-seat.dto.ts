import { z } from "zod";

export const CreateSeatDtoSchema = z.object({
  seatNumber: z.string().min(1).max(20)
});

export type CreateSeatDto = z.infer<typeof CreateSeatDtoSchema>;