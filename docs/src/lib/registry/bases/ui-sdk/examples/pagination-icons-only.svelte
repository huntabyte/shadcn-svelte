<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Pagination from "$lib/registry/bases/ui-sdk/ui/pagination/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const id = $props.id();
	let page = $state(2);
	let rowsPerPage = $state("25");
	const pageCount = $derived(Math.ceil(125 / Number(rowsPerPage)));
	const pageOptions = ["10", "25", "50", "100"];
</script>

<div class="flex items-center justify-between gap-4">
	<Field.Field orientation="horizontal" class="w-fit">
		<Field.Label id={`${id}-label`} for={id}>Rows per page</Field.Label>
		<Select.Root
			value={rowsPerPage}
			onValueChange={(value) => {
				if (typeof value === "string") {
					rowsPerPage = value;
					page = 1;
				}
			}}
		>
			<Select.Trigger {id} aria-labelledby={`${id}-label`} class="w-20"
				><Select.Value /></Select.Trigger
			>
			<Select.Content align="start">
				<Select.Group aria-label="Rows per page">
					{#each pageOptions as option (option)}
						<Select.Item value={option}>{option}</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
	</Field.Field>
	<Pagination.Root {pageCount} bind:page class="mx-0 w-auto">
		<Pagination.Content>
			<Pagination.Item><Pagination.Previous class="sm:[&_span]:hidden" /></Pagination.Item>
			<Pagination.Item><Pagination.Next class="sm:[&_span]:hidden" /></Pagination.Item>
		</Pagination.Content>
	</Pagination.Root>
</div>
