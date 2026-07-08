export type ReservationStatus = 'PENDING' | 'CONFIRMED';

export class Reservation {
  constructor(
    public readonly id: string,
    public readonly customerName: string,
    public readonly reservationDate: Date,
    public status: ReservationStatus = 'PENDING',
  ) {
    this.validate();
  }

  private validate(): void {
    if (!this.customerName || this.customerName.trim().length === 0) {
      throw new Error('El nombre del cliente es obligatorio.');
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const requestedDate = new Date(this.reservationDate);
    requestedDate.setHours(0, 0, 0, 0);

    if (requestedDate < today) {
      throw new Error('No se puede crear una reserva con fecha anterior al día de hoy.');
    }
  }

  confirm(): void {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const requestedDate = new Date(this.reservationDate);
    requestedDate.setHours(0, 0, 0, 0);

    if (requestedDate < today) {
      throw new Error('No se puede confirmar una reserva con fecha anterior al día de hoy.');
    }

    this.status = 'CONFIRMED';
  }
}
