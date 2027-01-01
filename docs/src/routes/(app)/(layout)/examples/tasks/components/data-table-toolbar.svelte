<script lang="ts" generics="TData extends RowData">
	import XIcon from "@lucide/svelte/icons/x";
	import Button from "$lib/registry/bases/bits-ui/ui/button/button.svelte";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
	import { DataTableFacetedFilter, DataTableViewOptions } from "./index.js";
	import { priorities, statuses } from "../data/data.js";
	import type { TasksTableFeatures } from "./data-table-features.js";
	import type { RowData, SvelteTable } from "@tanstack/svelte-table";

	let { table }: { table: SvelteTable<TasksTableFeatures, TData> } = $props();

	const isFiltered = $derived(table.atoms.columnFilters.get().length > 0);
	const statusCol = $derived(table.getColumn("status"));
	const priorityCol = $derived(table.getColumn("priority"));
</script>

<div class="flex items-center justify-between">
	<div class="flex flex-1 items-center space-x-2">
		<Input
			placeholder="Filter tasks..."
			value={(table.getColumn("title")?.getFilterValue() as string) ?? ""}
			oninput={(e) => {
				table.getColumn("title")?.setFilterValue(e.currentTarget.value);
			}}
			onchange={(e) => {
				table.getColumn("title")?.setFilterValue(e.currentTarget.value);
			}}
			class="h-8 w-[150px] lg:w-[250px]"
		/>

		{#if statusCol}
			<DataTableFacetedFilter column={statusCol} title="Status" options={statuses} />
		{/if}
		{#if priorityCol}
			<DataTableFacetedFilter column={priorityCol} title="Priority" options={priorities} />
		{/if}

		{#if isFiltered}
			<Button variant="ghost" onclick={() => table.resetColumnFilters()} class="h-8 px-2 lg:px-3">
				Reset
				<XIcon />
			</Button>
		{/if}
	</div>
	<DataTableViewOptions {table} />
</div>
