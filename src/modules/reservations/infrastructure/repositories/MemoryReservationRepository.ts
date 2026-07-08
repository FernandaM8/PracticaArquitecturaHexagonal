import { Reservation } from '../../domain/Reservation';
import { ReservationRepository } from '../../domain/ReservationRepository';

export class MemoryReservationRepository implements ReservationRepository {
  private reservations: Reservation[] = [];

  async save(reservation: Reservation): Promise<Reservation> {
    this.reservations.push(reservation);
    return reservation;
  }

  async findById(id: string): Promise<Reservation | null> {
    return this.reservations.find((reservation) => reservation.id === id) ?? null;
  }

  async findAll(): Promise<Reservation[]> {
    return this.reservations;
  }
}
