<script lang="ts">
	import { goto } from "$app/navigation";
	let { auction = {} } = $props();
	let error = $state('');

	async function addAuction(event: SubmitEvent) {
		event.preventDefault();
		const carId = auction.car.id;
		delete auction.car;
		auction.carId = carId;
		auction.beginDate = new Date(auction.beginDate).toISOString();
		auction.endDate = new Date(auction.endDate).toISOString();
		auction.closed = false;
		const resp = await fetch("http://localhost:3000/auctions", {
			method: "POST",
			headers: { 
				'Content-Type': 'application/json',
				Authorization: localStorage.getItem('token') ?? ''
			 },
			body: JSON.stringify(auction)
		})
		if (!resp.ok) {
			error = "Something went wrong, please try again.";
			return;
		}
		const respStatus = await fetch(`http://localhost:3000/cars/${carId}`, {
			method: "PATCH",
			headers: { 
				'Content-Type': 'application/json',
				Authorization: localStorage.getItem('token') ?? ''
			 },
			body: JSON.stringify({ status: "In an active auction" })
		})
		if (!respStatus.ok) {
			const { data: createdAuction } = await resp.json();
			await fetch(`http://localhost:3000/auctions/${createdAuction.id}`, {
				method: "DELETE",
				headers: { Authorization: localStorage.getItem('token') ?? '' }
			});
			error = "Something went wrong, please try again.";
			return;
		}
		goto('/');
	}

</script>

<section>
	<form onsubmit={addAuction}>
		<h2>What bidders will see</h2>
		<h3>{auction.car ? `${auction.car.year} ${auction.car.brand} ${auction.car.model}` : 'No car chosen'}</h3>
		<dl>
			<dt>Minimum bid</dt>
			<dd>€{auction.minimumBid ?? '-'}</dd>
			<dt>Starts</dt>
			<dd>{auction.beginDate}</dd>
			<dt>Ends</dt>
			<dd>{auction.endDate}</dd>
			<dt>Reserve price (only you see this)</dt>
			<dd>€{auction.reserve ?? '-'}</dd>
		</dl>
		<label><input type="checkbox" required/> I understand removal later needs an administrator's approval.</label>
		{#if error}
			<p>
				{error}
			</p>
		{/if}
		<button type="submit">Publish auction</button>
	</form>
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		gap: 12px;
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	dl {
		display: grid;
		grid-template-columns: 1fr auto;
		gap: 8px;
	}
	dd {
		margin: 0;
	}
	button {
		align-self: flex-start;
		padding: 10px 16px;
		background: #16181c;
		color: white;
		border: none;
	}
</style>
