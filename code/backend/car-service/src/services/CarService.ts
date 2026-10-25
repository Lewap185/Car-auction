import { prisma } from '../lib/prisma.js';

export class CarService {
  async getAll(userId: string) {
    return prisma.car.findMany({
      where: { user_id: userId}
    });
  }
  async getById(id: string) {
    return prisma.car.findUnique({
      where: { id },
    });
  }
  async createCar(car: any, filename: string) {
    return prisma.car.create({
      data: {...car, photos: { create: { filename } } }
    });
  }
  async updateStatus(id: string, status: string) {
    return prisma.car.update({
      where: { id },
      data: { status },
    });
  }
  async deleteCar(id: string) {
    return prisma.car.delete({
      where: { id },
    });
  }
  async getPhotosOfCar(carId: string) {
    return prisma.photo.findMany({
      where: {car_id: carId}
    });
  }}

export const carService = new CarService();
