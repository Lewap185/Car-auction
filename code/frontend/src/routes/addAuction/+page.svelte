<script lang="ts">
	import { onMount } from 'svelte';
	import { Header, AuctionCar, Price, Dates, Summary } from '#lib';

	let auction = $state({});
	let loggedIn = $state(false);
	onMount(async () => {
		const res = await fetch('http://localhost:3000/auth/verify', {
			headers: { Authorization: 'Bearer ' + localStorage.getItem('token') }
		});
		loggedIn = res.ok;
	});
</script>

{#if loggedIn}
	<Header />
	<AuctionCar bind:auction/>
	<Price bind:auction />
	<Dates bind:auction />
	<Summary {auction} />
{:else}
	<p>Not authorized to access this page.</p>
{/if}
