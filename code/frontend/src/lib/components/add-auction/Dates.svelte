<script lang="ts">
	let { auction = $bindable({}) } = $props();
</script>

<section>
	<h2>Dates</h2>
	<p>Pick the day and time bidding opens and closes.</p>
	<label>Start date and time <input type="datetime-local" bind:value={auction.beginDate} /></label>
	<label>End date and time <input type="datetime-local" bind:value={auction.endDate} /></label>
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
	h2,
	p {
		grid-column: span 2;
	}
	label {
		display: flex;
		flex-direction: column;
	}
</style>
