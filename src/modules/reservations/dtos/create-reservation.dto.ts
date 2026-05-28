import { z } from "zod";

export const CreateReservationDtoSchema = z.object({
  seatId: z.string().uuid()
});

export type CreateReservationDto = z.infer<typeof CreateReservationDtoSchema>;