<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";
</script>

<Pagination.Root pageCount={5} defaultPage={2}>
	<Pagination.Content>
		{#each [1, 2, 3, 4, 5] as page (page)}
			<Pagination.Item><Pagination.Link {page}>{page}</Pagination.Link></Pagination.Item>
		{/each}
	</Pagination.Content>
</Pagination.Root>
