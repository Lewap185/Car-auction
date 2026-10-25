<script lang="ts">
	import car from '#lib/assets/car.svg';
</script>

<div>
	<a href="/">VeloVault</a>
	<img src={car} alt="" />
	<h1>Sell your classic to collectors in the Netherlands and Belgium.</h1>
</div>

<style>
	div {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
		box-sizing: border-box;
		min-height: 100vh;
		padding: 24px;
		background: #16181c;
		color: white;
	}
	a {
		color: inherit;
		text-decoration: none;
		font-weight: bold;
		font-size: 1.2rem;
	}
</style>
