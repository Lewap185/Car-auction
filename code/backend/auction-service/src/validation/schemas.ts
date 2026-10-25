import { z } from 'zod';

export const createAuctionSchema = z.object({
  carId: z.string().trim().uuid('Car id must be a valid UUID'),
  minimumBid: z.number().int().positive('Minimum bid must be greater than 0'),
  reserve: z.number().int().positive('Reserve must be greater than 0'),
  // JSON has no date type, so accept ISO strings (or timestamps) and turn them into Dates
  beginDate: z.coerce.date(),
  endDate: z.coerce.date(),
})
  .refine((auction) => auction.reserve >= auction.minimumBid, {
    message: 'Reserve cannot be lower than the minimum bid',
    path: ['reserve'],
  })
  .refine((auction) => auction.endDate > auction.beginDate, {
    message: 'End date must be after the begin date',
    path: ['endDate'],
  });

export type CreateAuctionInput = z.infer<typeof createAuctionSchema>;
