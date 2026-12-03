<script lang="ts">
	import { PaginationNext } from "@ui-sdk/svelte/pagination";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		text = "Next",
		...props
	}: ComponentProps<typeof PaginationNext> & { text?: string } = $props();
</script>

<PaginationNext
	data-slot="pagination-next"
	aria-label="Go to next page"
	class={cn(buttonVariants({ variant: "ghost", size: "default" }), "cn-pagination-next", className)}
	{...props}
>
	<span class="cn-pagination-next-text hidden sm:block">{text}</span>
	<IconPlaceholder
		lucide="ChevronRightIcon"
		tabler="IconChevronRight"
		hugeicons="ArrowRight01Icon"
		phosphor="CaretRightIcon"
		remixicon="RiArrowRightSLine"
		data-icon="inline-end"
		class="rtl:rotate-180"
	/>
</PaginationNext>
