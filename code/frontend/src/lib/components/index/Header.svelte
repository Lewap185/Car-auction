<script lang="ts">
	let { userName = 'Johan Kodde' } = $props();


	function logout() {
		localStorage.removeItem('token');
	}
</script>

<header>
	<a class="logo" href="/">VeloVault</a>
	<nav>
		<a href="/">My garage</a>
		<a href="/add-car">Add a car</a>
		<a href="/create-auction">New auction</a>
	</nav>
	<div class="user">
		<span>{userName}</span>
		<a href="/login" onclick={logout}>Log out</a>
	</div>
</header>

<style>
	header {
		display: flex;
		align-items: center;
        justify-content: space-between;
		gap: 32px;
		padding: 16px 24px;
		background: #16181c;
		color: white;
	}
	a {
		color: inherit;
		text-decoration: none;
	}
    a:hover {
        color: rgb(200, 198, 198);
    }
	.logo {
		font-weight: bold;
		font-size: 1.2rem;
	}
	nav,
	.user {
		display: flex;
		gap: 16px;
	}
	.user {
		margin-left: auto;
	}
</style>
