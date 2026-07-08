import fs from 'fs/promises';
import path from 'path';

import { Reservation } from '../../domain/Reservation';
import { ReservationRepository } from '../../domain/ReservationRepository';

export class DatabaseReservationRepository implements ReservationRepository {
  private readonly filePath = path.resolve(
    process.cwd(),
    'data',
    'reservations.json',
  );

  async save(reservation: Reservation): Promise<Reservation> {
    const reservations = await this.readFile();

    reservations.push({
      id: reservation.id,
      customerName: reservation.customerName,
      reservationDate: reservation.reservationDate.toISOString(),
      status: reservation.status,
    });

    await fs.writeFile(this.filePath, JSON.stringify(reservations, null, 2));

    return reservation;
  }

  async findById(id: string): Promise<Reservation | null> {
    const reservations = await this.readFile();
    const reservation = reservations.find((item) => item.id === id);

    if (!reservation) {
      return null;
    }

    return new Reservation(
      reservation.id,
      reservation.customerName,
      new Date(reservation.reservationDate),
      reservation.status,
    );
  }

  async findAll(): Promise<Reservation[]> {
    const reservations = await this.readFile();

    return reservations.map(
      (reservation) =>
        new Reservation(
          reservation.id,
          reservation.customerName,
          new Date(reservation.reservationDate),
          reservation.status,
        ),
    );
  }

  private async readFile(): Promise<
    {
      id: string;
      customerName: string;
      reservationDate: string;
      status: 'PENDING' | 'CONFIRMED';
    }[]
  > {
    const data = await fs.readFile(this.filePath, 'utf-8');
    return JSON.parse(data);
  }
}
