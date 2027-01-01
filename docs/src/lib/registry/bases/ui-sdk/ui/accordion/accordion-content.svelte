<script lang="ts">
	import { AccordionPanel } from "@ui-sdk/svelte/accordion";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof AccordionPanel> = $props();
</script>

<AccordionPanel {...props} class="cn-accordion-content overflow-hidden">
	{#snippet children(state)}
		<div
			class={cn(
				"cn-accordion-content-inner h-(--accordion-panel-height) data-ending-style:h-0 data-starting-style:h-0 [&_a]:underline [&_a]:underline-offset-3 [&_a]:hover:text-foreground [&_p:not(:last-child)]:mb-4",
				className
			)}
		>
			{@render content?.(state)}
		</div>
	{/snippet}
</AccordionPanel>
