<script lang="ts">
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";
</script>

<Pagination.Root pageCount={5} defaultPage={2}>
	<Pagination.Content>
		<Pagination.Item><Pagination.Previous /></Pagination.Item>
		<Pagination.Item><Pagination.Next /></Pagination.Item>
	</Pagination.Content>
</Pagination.Root>
