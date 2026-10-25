import 'dotenv/config';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3';

const adapter = new PrismaBetterSqlite3({
  url: process.env.DATABASE_URL || 'file:./data/database.sqlite',
});
const prisma = new PrismaClient({ adapter });

// Id of the demo "student" user in auth-service (a separate database, so stored as a plain string)
const DEMO_SELLER_ID = '1';

// Fixed ids so auction-service/prisma/seed.ts can reference these cars across reseeds
const cars = [
  {
    id: '00000000-0000-4000-8000-000000000001',
    brand: 'Volkswagen', model: 'Golf', year: 2019, color: 'Blue', mileage: 42000, estimated_value: 16500,
    description: 'Well-kept hatchback with a 1.5 TSI engine and adaptive cruise control.',
    history: 'One previous owner. Full dealer service history, timing belt replaced in 2023.',
    status: 'In an active auction',
  },
  {
    id: '00000000-0000-4000-8000-000000000002',
    brand: 'Toyota', model: 'Corolla', year: 2021, color: 'White', mileage: 18000, estimated_value: 21000,
    description: 'Hybrid sedan, very economical, with a reversing camera and Apple CarPlay.',
    history: 'First owner. Serviced yearly at the Toyota dealer, no accidents.',
    status: 'closed',
  },
  {
    id: '00000000-0000-4000-8000-000000000003',
    brand: 'fiat', model: 'spider', year: 2010, color: 'red', mileage: 100000, estimated_value: 20000,
    description: '320i with sport seats, leather interior and navigation.',
    history: 'Two previous owners. Minor repair to the rear bumper in 2020, invoices available.',
    status: 'in a pending auction',
  },
  
  {
    id: '00000000-0000-4000-8000-000000000004',
    brand: 'Ford', model: 'Focus', year: 2020, color: 'Red', mileage: 30000, estimated_value: 15000,
    description: 'Practical estate with a large boot and heated front seats.',
    history: 'One previous owner. New tyres and brakes in 2024.',
    status: 'in an active auction',
  },
  {
    id: '00000000-0000-4000-8000-000000000005',
    brand: 'Tesla', model: 'Model 3', year: 2022, color: 'Grey', mileage: 12000, estimated_value: 34000,
    description: 'Long Range with Autopilot and a glass roof.',
    history: 'First owner. Battery health checked at 97%, no accidents.',
    status: 'not in an auction',
  },
  {
    id: '00000000-0000-4000-8000-000000000006',
    brand: 'BMW', model: '3 Series', year: 2018, color: 'Black', mileage: 65000, estimated_value: 19500,
    description: '320i with sport seats, leather interior and navigation.',
    history: 'Two previous owners. Minor repair to the rear bumper in 2020, invoices available.',
    status: 'not in an auction',
  },
];

// Filenames refer to the images in src/photos
const photos = [
  { car_id: '00000000-0000-4000-8000-000000000001', filename: 'volkswagen.png' },
  { car_id: '00000000-0000-4000-8000-000000000002', filename: 'toyota.png' },
  { car_id: '00000000-0000-4000-8000-000000000003', filename: 'fiat.png' },
  { car_id: '00000000-0000-4000-8000-000000000004', filename: 'ford.png' },
  { car_id: '00000000-0000-4000-8000-000000000005', filename: 'tesla.png' },
  { car_id: '00000000-0000-4000-8000-000000000006', filename: 'bmw.png' },
];

async function main() {
  console.log('Starting database seed...');

  await prisma.photo.deleteMany();
  await prisma.car.deleteMany();

  await prisma.car.createMany({
    data: cars.map((car) => ({ ...car, user_id: DEMO_SELLER_ID })),
  });

  await prisma.photo.createMany({ data: photos });

  console.log('Database seeded successfully.');
  console.log(`Created ${cars.length} cars and ${photos.length} photos.`);
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
