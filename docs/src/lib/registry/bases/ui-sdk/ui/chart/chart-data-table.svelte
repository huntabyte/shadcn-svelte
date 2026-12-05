<script lang="ts">
	let {
		caption,
		headings,
		rows,
	}: {
		caption: string;
		headings: readonly string[];
		rows: readonly (readonly (string | number)[])[];
	} = $props();
</script>

<table class="sr-only">
	<caption>{caption}</caption>
	<thead>
		<tr>
			{#each headings as heading, index (index)}
				<th scope="col">{heading}</th>
			{/each}
		</tr>
	</thead>
	<tbody>
		{#each rows as [label, ...values], index (index)}
			<tr>
				<th scope="row">{label}</th>
				{#each values as value, index (index)}
					<td>{value}</td>
				{/each}
			</tr>
		{/each}
	</tbody>
</table>
