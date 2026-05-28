import { AppError } from "../../common/errors/AppError";
import { CreateSeatDto } from "./dtos/create-seat.dto";
import { SeatRepository } from "./seat.repository";

export class SeatService {
  constructor(private readonly seatRepository = new SeatRepository()) {}

  async create(dto: CreateSeatDto) {
    try {
      return await this.seatRepository.create(dto.seatNumber);
    } catch {
      throw new AppError(409, "Seat already exists");
    }
  }

  async findAll() {
    return this.seatRepository.findAll();
  }
}