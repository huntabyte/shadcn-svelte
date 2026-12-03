<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Pagination.Root pageCount={3} defaultPage={1}>
		<Pagination.Content>
			<Pagination.Item><Pagination.Previous /></Pagination.Item>
			{#each [1, 2, 3] as page (page)}
				<Pagination.Item><Pagination.Link {page}>{page}</Pagination.Link></Pagination.Item>
			{/each}
			<Pagination.Item><Pagination.Next /></Pagination.Item>
		</Pagination.Content>
	</Pagination.Root>
</div>
