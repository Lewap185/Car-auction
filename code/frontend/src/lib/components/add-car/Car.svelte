<script lang="ts">
	let { car = $bindable({}) } = $props();
</script>

<section>
	<h2>The car</h2>
	<label>Make <input form="add-car" bind:value={car.brand} required /></label>
	<label>Model <input form="add-car" bind:value={car.model} required /></label>
	<label>Year <input form="add-car" type="number" min="1" bind:value={car.year} required /></label>
	<label>Colour <input form="add-car" bind:value={car.color} required /></label>
	<label>Mileage (km) <input form="add-car" type="number" min="0" bind:value={car.mileage} required /></label>
	<label>Estimated value (€) <input form="add-car" type="number" min="1" bind:value={car.estimated_value} required /></label>
</section>

<style>
	section {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	h2 {
		grid-column: span 2;
	}
	label {
		display: flex;
		flex-direction: column;
	}
</style>
