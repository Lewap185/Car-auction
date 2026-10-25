<script lang="ts">
	import { onMount } from 'svelte';
	import { Header, Car, Condition, Photos, DescriptionHistory } from '#lib';

	let car = $state({});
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
	<Car bind:car />
	<Condition bind:car />
	<Photos bind:car />
	<DescriptionHistory bind:car />
{:else}
	<p>Not authorized to access this page.</p>
{/if}
