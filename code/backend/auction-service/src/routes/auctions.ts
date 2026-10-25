import { Router } from 'express';
import { auctionService } from '../services/index.js';
import { asyncHandler } from '../middleware/errorHandling.js';
import { createAuctionSchema } from '../validation/schemas.js';

export const auctionsRouter = Router();

interface Car {
  id: string;
  userId: string;
  model: string;
  year: number;
  brand: string;
  color: string;
  mileage: number;
  estimated_value: number;
  description: string;
  history: string;
  status: string;
  createdAt: Date;
}
interface CarsResponse {
  data: CarWithPhotos[]
  meta: { count: number }
}
interface CarWithPhotos {
	car: Car;
	photos: Photo[];
}
interface Photo {
  id: string;
  carId: string;
  filename: string;
}

auctionsRouter.get('/', asyncHandler(async (_req, res) => {
  const user_id =  _req.headers.user_id;
  const response = await fetch("http://localhost:4000/cars", {
    headers: { user_id: String(user_id) },
  });
  const carsResponse = await response.json() as CarsResponse;
  const carsWithPhotos = carsResponse.data;
  const auctions = [];
  for (let i = 0; i < carsWithPhotos.length; i++) {
    const carWithPhotos = carsWithPhotos[i];
    const auction = await auctionService.getByCarId(carWithPhotos.car.id);
    if (auction !== null) {
      const auctionWithCarAndPhoto = {
        auction: auction,
        car: carWithPhotos.car,
        photos: carWithPhotos.photos
      }
      auctions.push(auctionWithCarAndPhoto);
    }
  }
  res.json({ data: auctions, meta: { count: auctions.length } });
}));

auctionsRouter.get('/:id', asyncHandler(async (req, res) => {
  const auction = await auctionService.getById(req.params.id);
  if (!auction) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Auction not found' } });
    return;
  }
  res.json({ data: auction });
}));

auctionsRouter.post('/', asyncHandler(async (req, res) => {
  const input = createAuctionSchema.parse(req.body);
  const auction = await auctionService.create(input);
  res.status(201).json({ data: auction });
}));

auctionsRouter.delete('/:id', asyncHandler(async (req, res) => {
  const auction = await auctionService.getById(req.params.id);
  if (!auction) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Auction not found' } });
    return;
  }
  const deletedAuction = await auctionService.delete(auction.id);
  res.json({ data: deletedAuction });
}));
