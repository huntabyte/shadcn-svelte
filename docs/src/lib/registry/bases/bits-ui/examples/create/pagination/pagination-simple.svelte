<script lang="ts">
	import * as Pagination from "$lib/registry/bases/bits-ui/ui/pagination/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Simple">
	<Pagination.Root page={2} count={50} perPage={10}>
		{#snippet children({ pages, currentPage })}
			<Pagination.Content>
				{#each pages as page (page.key)}
					<Pagination.Item>
						{#if page.type === "ellipsis"}
							<Pagination.Ellipsis />
						{:else}
							<Pagination.Link {page} isActive={currentPage === page.value} />
						{/if}
					</Pagination.Item>
				{/each}
			</Pagination.Content>
		{/snippet}
	</Pagination.Root>
</Example>
