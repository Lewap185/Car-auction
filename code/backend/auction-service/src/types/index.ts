export interface Auction {
  id: string;
  carId: string;
  minimumBid: number;
  reserve: number;
  beginDate: Date;
  endDate: Date;
  createdAt: Date;
}
