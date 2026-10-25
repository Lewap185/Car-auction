import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./data/database.sqlite',
});
const prisma = new PrismaClient({ adapter });

// Fixed ids of the sample cars in car-service/prisma/seed.ts (a separate database, so stored as plain strings)
const CAR_IDS = {
  golf: '00000000-0000-4000-8000-000000000001',
  corolla: '00000000-0000-4000-8000-000000000002',
  spider: '00000000-0000-4000-8000-000000000003',
  focus: '00000000-0000-4000-8000-000000000004',
};

const DAY = 24 * 60 * 60 * 1000;

// Dates are relative to the moment of seeding, so there is always a mix of finished, running and upcoming auctions
function daysFromNow(days: number) {
  return new Date(Date.now() + days * DAY);
}

const auctions = [
  { carId: CAR_IDS.golf, minimumBid: 12000, reserve: 15500, beginDate: daysFromNow(-2), endDate: daysFromNow(5), closed: false },
  { carId: CAR_IDS.corolla, minimumBid: 16000, reserve: 20000, beginDate: daysFromNow(-4), endDate: daysFromNow(-3), closed: true },
  { carId: CAR_IDS.spider, minimumBid: 20000, reserve: 30000, beginDate: daysFromNow(-10), endDate: daysFromNow(-5), closed: false },
  { carId: CAR_IDS.focus, minimumBid: 11000, reserve: 14000, beginDate: daysFromNow(-20), endDate: daysFromNow(10), closed: false },
];

async function main() {
  console.log('Starting database seed...');

  await prisma.auction.deleteMany();

  await prisma.auction.createMany({ data: auctions });

  console.log('Database seeded successfully.');
  console.log(`Created ${auctions.length} auctions.`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
