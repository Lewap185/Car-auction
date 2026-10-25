<script lang="ts">
	let { car = $bindable({}) } = $props();

	// FR-08: every grade is explained wherever it appears
	const conditions = [
		{ value: 1, title: 'Concours', text: 'Among the best examples anywhere. Restored or preserved to show standard, with no visible flaws.' },
		{ value: 2, title: 'Excellent', text: 'Could win a local show. Wear is only visible on close inspection and everything works as it should.' },
		{ value: 3, title: 'Good', text: "A driver's car. Runs well, with small cosmetic flaws and no serious rust." },
		{ value: 4, title: 'Fair', text: 'Runs and drives but needs work. Clear wear, some rust or known mechanical problems.' },
		{ value: 5, title: 'Project', text: 'Needs a full restoration. May not run and parts may be missing.' }
	];
</script>

<section>
	<h2 id="condition">Condition</h2>
	<p>Pick the grade that fits best. Bidders see the same explanation on your listing.</p>
	<div role="radiogroup" aria-labelledby="condition">
		{#each conditions as condition (condition.value)}
			<label>
				<input form="add-car" type="radio" name="condition" value={condition.value} bind:group={car.condition} required />
				<strong>{condition.title}</strong>
				<span>{condition.text}</span>
			</label>
		{/each}
	</div>
</section>

<style>
	section {
		margin: 24px;
		padding: 16px;
		border: 1px solid #ddd;
	}
	div {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	label {
		display: grid;
		grid-template-columns: auto 1fr;
		column-gap: 8px;
		padding: 12px;
		border: 1px solid #ddd;
		cursor: pointer;
	}
	label:has(input:checked) {
		border-color: #16181c;
		background: #f4f4f4;
	}
	span {
		grid-column: 2;
		color: #555;
	}
</style>
