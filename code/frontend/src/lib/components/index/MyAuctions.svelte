<script lang="ts">
	import { onMount } from 'svelte';

	let auctionsWithPhotos: App.AuctionWithPhotos[] = $state([]);
	let error = $state('');

	onMount(async () => {
		const res = await fetch('http://localhost:3000/auctions', {
			headers: { Authorization: localStorage.getItem('token') ?? '' }
		});
		const json = await res.json();
		if (!json) {
			error = "Something went wrong when loading the cars. Please try refreshing the page."
		}
		auctionsWithPhotos = json.data;
	});

	function status(auction: any) {
		const now = new Date();
		if (now < new Date(auction.beginDate)) return 'Pending';
		if (now > new Date(auction.endDate)) {
			if (auction.closed) {
				return "Closed";
			}
			else {
				return "Pending";
			}
		}
		return 'Active';
	}
</script>

<section>
	<h2>My auctions</h2>
	<table>
		<thead>
			<tr><th>Car</th><th>Car name</th><th>Status</th><th>Minimum bid</th><th>Reserve</th><th>Started</th><th>Ends</th></tr>
		</thead>
		<tbody>
			{#each auctionsWithPhotos as auctionWithPhotos (auctionWithPhotos.auction.id)}
				<tr>
					<td><img src="http://localhost:3000/cars/photos/{auctionWithPhotos.photos[0].filename}" alt=""></td>
					<td>{auctionWithPhotos.car.year} {auctionWithPhotos.car.brand} {auctionWithPhotos.car.model}</td>
					<td>{status(auctionWithPhotos.auction)}</td>
					<td>€{auctionWithPhotos.auction.minimumBid}</td>
					<td>€{auctionWithPhotos.auction.reserve}</td>
					<td>{new Date(auctionWithPhotos.auction.beginDate).toLocaleString()}</td>
					<td>{new Date(auctionWithPhotos.auction.endDate).toLocaleString()}</td>
				</tr>
			{/each}
		</tbody>
	</table>
</section>

<style>
	section {
		padding: 0 24px;
	}
	table {
		width: 100%;
		border-collapse: collapse;
	}
	img {
		width: 125px;
		height: auto;
	}
	th,
	td {
		padding: 8px 0;
		text-align: left;
		border-bottom: 1px solid #ddd;
	}
</style>
