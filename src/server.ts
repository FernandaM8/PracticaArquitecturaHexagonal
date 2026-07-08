import express from 'express';
import { ReservationController } from './modules/reservations/infrastructure/controllers/ReservationController';

const app = express();
const port = 3000;

app.use(express.json());

const reservationController = new ReservationController();

app.post('/reservations', async (request, response) => {
  return reservationController.create(request, response);
});

app.listen(port, () => {
  console.log(`🚀 Servidor ejecutándose en http://localhost:${port}`);
});
