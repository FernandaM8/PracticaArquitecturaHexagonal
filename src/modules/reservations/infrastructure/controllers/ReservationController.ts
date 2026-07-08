import { Request, Response } from 'express';

import { CreateReservationUseCase } from '../../use-cases/CreateReservationUseCase';
import { DatabaseReservationRepository } from '../repositories/DatabaseReservationRepository';
// Si quieres usar el otro repositorio, solo cambia esta línea:
// import { DatabaseReservationRepository } from '../repositories/DatabaseReservationRepository';

export class ReservationController {
  async create(request: Request, response: Response): Promise<Response> {
    try {
      // Cambiando esta línea puedes intercambiar el repositorio
      const repository = new DatabaseReservationRepository();

      const createReservationUseCase = new CreateReservationUseCase(repository);

      const reservation = await createReservationUseCase.execute({
        id: request.body.id,
        customerName: request.body.customerName,
        reservationDate: new Date(request.body.reservationDate),
      });

      return response.status(201).json(reservation);
    } catch (error) {
      return response.status(400).json({
        message: error instanceof Error ? error.message : 'Error inesperado',
      });
    }
  }
}
