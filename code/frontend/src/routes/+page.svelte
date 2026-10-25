<script lang="ts">
	import { onMount } from 'svelte';
	import { Header, MyGarage, MyAuctions, MyCars } from '#lib';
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
	<MyGarage />
	<MyAuctions />
	<MyCars />
{:else}
	<p>Not authorized to access this page.</p>
{/if}
