<script lang="ts">
	import { Pagination as PaginationPrimitive } from "@ui-sdk/svelte/pagination";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		page = $bindable(),
		...restProps
	}: ComponentProps<typeof PaginationPrimitive> = $props();
</script>

<PaginationPrimitive
	data-slot="pagination"
	bind:page
	aria-label="pagination"
	class={cn("cn-pagination mx-auto flex w-full justify-center", className)}
	{...restProps}
/>
