<script lang="ts">
	import { onMount } from 'svelte';
	let { auction = $bindable({}) } = $props();

	let carsWithPhotos: App.CarWithPhotos[] = $state([]);
	let error = $state('');

	onMount(async () => {
		const res = await fetch('http://localhost:3000/cars', {
			headers: { Authorization: localStorage.getItem('token') ?? '' }
		});
		const json = await res.json();
		if (!json) {
			error = "Something went wrong when loading the cars. Please try refreshing the page."
		}
		carsWithPhotos = json.data;
	});

	function isInAuction(car: any): boolean {
		const status = car.status;
		if (status.includes("active") || status.includes("pending") || status.includes("closed")) {
			return true;
		}
		return false;
	}
</script>

<section>
	<h2>Car</h2>
	<p>Cars in an open, pending or closed auction can't be chosen.</p>
	{#each carsWithPhotos as carWithPhotos (carWithPhotos.car.id)}
		<label>
			<input type="radio" name="car" value={carWithPhotos.car} bind:group={auction.car} disabled={isInAuction(carWithPhotos.car)} />
			<img src="http://localhost:3000/cars/photos/{carWithPhotos.photos[0].filename}" alt="" />
			<strong>{carWithPhotos.car.year} {carWithPhotos.car.brand} {carWithPhotos.car.model} {carWithPhotos.car.color}</strong>
			<span>{isInAuction(carWithPhotos.car) ? carWithPhotos.car.status : ""}</span>
		</label>
	{/each}
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 8px;
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	label {
		display: grid;
		grid-template-columns: auto auto 1fr;
		align-items: center;
		column-gap: 12px;
		padding: 12px;
		border: 1px solid #ddd;
	}
	label:has(input:disabled) {
		opacity: 0.5;
	}
	input, img {
		grid-row: span 2;
	}
	img {
		width: 100px;
		height: auto;
		object-fit: cover;
	}
	span {
		grid-column: 3;
		color: #555;
	}
</style>
