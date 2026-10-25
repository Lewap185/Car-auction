<script lang="ts">
	import { onMount } from 'svelte';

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
</script>

<section>
	<h2>My cars</h2>
	<div class="grid">
		{#if error == ''}
			{#each carsWithPhotos as carWithPhotos (carWithPhotos.car.id)}
			<article>
				<img src="http://localhost:3000/cars/photos/{carWithPhotos.photos[0].filename}" alt="" />
				<h3>{carWithPhotos.car.year} {carWithPhotos.car.brand} {carWithPhotos.car.model}</h3>
				<p>{carWithPhotos.car.mileage} km · {carWithPhotos.car.color} · {carWithPhotos.car.status}</p>
			</article>
		{/each}
		{:else}
			{error}
		{/if}
	</div>
</section>

<style>
	section {
		padding: 0 24px;
	}
	.grid {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 16px;
	}
	article {
		border: 1px solid #ddd;
		padding: 12px;
	}
	img {
		width: 100%;
		background: #16181c;
	}
	a {
		padding: 6px 10px;
		background: #16181c;
		color: white;
		border: none;
		text-decoration: none;
	}
	a:hover {
        background-color: rgb(74, 73, 73);
    }
</style>
