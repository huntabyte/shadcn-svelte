<script lang="ts">
	import { PaginationPrevious } from "@ui-sdk/svelte/pagination";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		text = "Previous",
		...props
	}: ComponentProps<typeof PaginationPrevious> & { text?: string } = $props();
</script>

<PaginationPrevious
	data-slot="pagination-previous"
	aria-label="Go to previous page"
	class={cn(
		buttonVariants({ variant: "ghost", size: "default" }),
		"cn-pagination-previous",
		className
	)}
	{...props}
>
	<IconPlaceholder
		lucide="ChevronLeftIcon"
		tabler="IconChevronLeft"
		hugeicons="ArrowLeft01Icon"
		phosphor="CaretLeftIcon"
		remixicon="RiArrowLeftSLine"
		data-icon="inline-start"
		class="rtl:rotate-180"
	/>
	<span class="cn-pagination-previous-text hidden sm:block">{text}</span>
</PaginationPrevious>
