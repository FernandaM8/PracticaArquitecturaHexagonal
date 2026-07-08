import { Reservation } from '../domain/Reservation';
import type { ReservationRepository } from '../domain/ReservationRepository';

interface CreateReservationDTO {
  id: string;
  customerName: string;
  reservationDate: Date;
}

export class CreateReservationUseCase {
  constructor(private readonly reservationRepository: ReservationRepository) {}

  async execute(data: CreateReservationDTO): Promise<Reservation> {
    const reservation = new Reservation(
      data.id,
      data.customerName,
      data.reservationDate,
    );

    await this.reservationRepository.save(reservation);

    return reservation;
  }
}
