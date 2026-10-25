<script lang="ts">
	import { goto } from "$app/navigation";
	let { car = $bindable({}) } = $props();
	let error = $state('');

	async function addCar(event: SubmitEvent) {
		event.preventDefault();
		const photos = car.photos;
		delete car.photos;
		car.status = "not in an auction";
		const formData = new FormData();
		for (const photo of photos) {
			formData.append('photos', photo);
		}
		formData.append('car', JSON.stringify(car));
		const response = await fetch('http://localhost:3000/cars', {
			method: 'POST',
			headers: {
				Authorization: localStorage.getItem('token') ?? ''
			},
			body: formData
		});
		if (!response.ok) {
			error = "Something went wrong, please try again.";
			return;
		}
		goto('/');
	}
</script>

<section>
	<form id="add-car" onsubmit={addCar}>
		<h2>Description and history</h2>
		<label>
			Description
			<textarea rows="8" bind:value={car.description} required></textarea>
		</label>
		<label>
			History
			<textarea rows="4" bind:value={car.history} required></textarea>
		</label>
		{#if error}
			<p>
				{error}
			</p>
		{/if}
		<button type="submit">Save car</button>
	</form>
</section>

<style>
	section {
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 12px;
	}
	label {
		display: flex;
		flex-direction: column;
	}
	button {
		align-self: flex-start;
		padding: 10px 16px;
		background: #16181c;
		color: white;
		border: none;
	}
</style>
