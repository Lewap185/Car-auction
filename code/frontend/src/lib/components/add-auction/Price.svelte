<script lang="ts">
	let { auction = $bindable({}) } = $props();
</script>

<section>
	<h2>Price</h2>
	<label>Minimum bid (€) <input type="number" min="0" bind:value={auction.minimumBid} /></label>
	<label>Reserve price (€) <input type="number" min="0" bind:value={auction.reserve} /></label>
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
