import { prisma } from '../lib/prisma.js';
import type { CreateAuctionInput } from '../validation/schemas.js';

export class AuctionService {
  async getAll() {
    return prisma.auction.findMany();
  }
  async getById(id: string) {
    return prisma.auction.findUnique({
      where: { id },
    });
  }
  async create(auction: CreateAuctionInput) {
    return prisma.auction.create({
      data: auction,
    });
  }
  async getByCarId(carId: string) {
    return prisma.auction.findUnique({
      where: { carId }
    })
  }
  async delete(id: string) {
    return prisma.auction.delete({
      where: { id },
    });
  }
}

export const auctionService = new AuctionService();
