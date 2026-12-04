<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";

	let page = $state(2);
	const firstPage = $derived(Math.max(1, Math.min(page - 1, 8)));
	const pages = $derived([firstPage, firstPage + 1, firstPage + 2]);
</script>

<Pagination.Root pageCount={10} bind:page>
	<Pagination.Content>
		<Pagination.Item><Pagination.Previous /></Pagination.Item>
		{#each pages as number (number)}
			<Pagination.Item><Pagination.Link page={number}>{number}</Pagination.Link></Pagination.Item>
		{/each}
		{#if firstPage < 8}
			<Pagination.Item><Pagination.Ellipsis /></Pagination.Item>
		{/if}
		<Pagination.Item><Pagination.Next /></Pagination.Item>
	</Pagination.Content>
</Pagination.Root>
