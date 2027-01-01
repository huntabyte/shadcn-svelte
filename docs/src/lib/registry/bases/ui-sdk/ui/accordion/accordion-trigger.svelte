<script lang="ts">
	import { AccordionHeader, AccordionTrigger } from "@ui-sdk/svelte/accordion";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof AccordionTrigger> = $props();
</script>

<AccordionHeader class="flex">
	<AccordionTrigger
		{...props}
		class={cn(
			"cn-accordion-trigger group/accordion-trigger relative flex flex-1 items-start justify-between border border-transparent transition-all outline-none aria-disabled:pointer-events-none aria-disabled:opacity-50",
			className
		)}
	>
		{#snippet children(state)}
			{@render content?.(state)}
			<IconPlaceholder
				lucide="ChevronDownIcon"
				tabler="IconChevronDown"
				hugeicons="ArrowDown01Icon"
				phosphor="CaretDownIcon"
				remixicon="RiArrowDownSLine"
				data-slot="accordion-trigger-icon"
				class="cn-accordion-trigger-icon pointer-events-none shrink-0 group-aria-expanded/accordion-trigger:hidden"
			/>
			<IconPlaceholder
				lucide="ChevronUpIcon"
				tabler="IconChevronUp"
				hugeicons="ArrowUp01Icon"
				phosphor="CaretUpIcon"
				remixicon="RiArrowUpSLine"
				data-slot="accordion-trigger-icon"
				class="cn-accordion-trigger-icon pointer-events-none hidden shrink-0 group-aria-expanded/accordion-trigger:inline"
			/>
		{/snippet}
	</AccordionTrigger>
</AccordionHeader>
