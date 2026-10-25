import { Router } from 'express';
import { carService } from '../services/index.js';
import { asyncHandler } from '../middleware/errorHandling.js';
import { createCarSchema, updateCarStatusSchema } from '../validation/schemas.js';
import multer from 'multer';

export const carsRouter = Router();

const upload = multer({
  storage: multer.diskStorage({
    destination: 'src/photos',
    filename: (_req, file, cb) => cb(null, file.originalname),
  }),
});

carsRouter.get('/', asyncHandler(async (_req, res) => {
  const userId = _req.headers.user_id as string;
  if(!userId) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'No user given' } });
    return;
  }
  const cars = await carService.getAll(userId);
  if (!cars) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Car not found' } });
    return;
  }
  const carsWithPhotos: any[] = [];
  for (let i = 0; i < cars.length; i++) {
    const car = cars[i];
    const photos = await carService.getPhotosOfCar(car.id);
    if (!photos) {
      res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Photos not found' } });
    }
    const carWithPhotos = {
      car: car,
      photos: photos
    }
    carsWithPhotos.push(carWithPhotos)
  }
  res.json({ data: carsWithPhotos, meta: { count: cars.length } });
}));

carsRouter.get('/:id', asyncHandler(async (req, res) => {
  const car = await carService.getById(req.params.id);
  if (!car) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Car not found' } });
    return;
  }
  res.json({ data: car });
}));

carsRouter.post('/', upload.single('photos'), asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400).json({ error: { code: 'VALIDATION_ERROR', message: 'Photo is required' } });
    return;
  }
  const carZod = createCarSchema.parse({ ...JSON.parse(req.body.car), user_id: req.headers.user_id });
  const car = await carService.createCar(carZod, req.file.filename);
  res.status(201).json({ data: car });
}));

carsRouter.patch('/:id', asyncHandler(async (req, res) => {
  const { status } = updateCarStatusSchema.parse(req.body);
  const car = await carService.getById(req.params.id);
  if (!car) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Car not found' } });
    return;
  }
  const updatedCar = await carService.updateStatus(car.id, status);
  res.json({ data: updatedCar });
}));

carsRouter.delete('/:id', asyncHandler(async (req, res) => {
  const car = await carService.getById(req.params.id);
  if (!car) {
    res.status(404).json({ error: { code: 'NOT_FOUND', message: 'Car not found' } });
    return;
  }
  const animal = await carService.deleteCar(car.id);
  res.json({ data: animal});
}))
