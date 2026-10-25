<script lang="ts">
	import { goto } from '$app/navigation';

	let email = $state('');
	let password = $state('');
	let error = $state('');

	async function login(event: SubmitEvent) {
		event.preventDefault();
		const res = await fetch('http://localhost:3000/auth/login', {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ email, password })
		});
		if (!res.ok) {
			error = 'Wrong email or password';
			return;
		}
		const { token } = await res.json();
		localStorage.setItem('token', token);
		goto('/');
	}
</script>

<main>
	<form onsubmit={login}>
		<h2>Log in</h2>
		<p>Welcome back. Log in to manage your cars and auctions.</p>
		<label for="email">Email</label>
		<input id="email" type="email" bind:value={email} required />
		<label for="password">Password</label>
		<input id="password" type="password" bind:value={password} required />
		{#if error}<p>{error}</p>{/if}
		<button>Log in</button>
		<p>No account yet? <a href="/register">Create an account</a></p>
	</form>
</main>

<style>
	main {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: center;
	}
	form {
		display: flex;
		flex-direction: column;
		gap: 8px;
		width: 320px;
	}
	button {
		padding: 10px;
		background: #16181c;
		color: white;
		border: none;
	}
</style>
