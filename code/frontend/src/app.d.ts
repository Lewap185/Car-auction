// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		export interface Car {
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
		export interface CarWithPhotos {
			car: Car;
			photos: Photo[];
		}
		export interface Photo {
			id: string;
			carId: string;
			filename: string;
		}
		export interface Auction {
			id: string;
			carId: string;
			minimumBid: number;
			reserve: number;
			beginDate: Date;
			endDate: Date;
			createdAt: Date;
			closed: boolean;
		}
		export interface AuctionWithPhotos {
			auction: Auction;
			car: Car;
			photos: Photo[];
		}
	}
}

export {};
