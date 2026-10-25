<script lang="ts">
	let { car = $bindable({}) } = $props();
</script>

<section>
	<h2>Photos</h2>
	<p>Every side, the interior, engine bay and paperwork.</p>
	<label>
		Drop photos here or click to choose
		<input type="file" accept="image/jpeg,image/png" multiple bind:files={car.photos} required />
	</label>
	<div>
		{#each car.photos as photo}
			<img src={URL.createObjectURL(photo)} alt="" />
		{/each}
	</div>
</section>

<style>
	section {
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	label {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;
		padding: 32px;
		border: 2px dashed #ccc;
	}
	div {
		display: flex;
		gap: 8px;
		margin-top: 8px;
	}
	img {
		height: 80px;
	}
</style>
