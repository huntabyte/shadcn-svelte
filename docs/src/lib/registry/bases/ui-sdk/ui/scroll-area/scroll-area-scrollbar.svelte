<script lang="ts">
	import { ScrollAreaScrollbar as ScrollAreaScrollbarPrimitive } from "@ui-sdk/svelte/scroll-area";
	import { ScrollAreaThumb } from "@ui-sdk/svelte/scroll-area";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		orientation = "vertical",
		children: content,
		...restProps
	}: ComponentProps<typeof ScrollAreaScrollbarPrimitive> = $props();
</script>

<ScrollAreaScrollbarPrimitive
	data-slot="scroll-area-scrollbar"
	{orientation}
	data-horizontal={orientation === "horizontal" ? "" : undefined}
	data-vertical={orientation === "vertical" ? "" : undefined}
	data-orientation={orientation}
	class={cn(
		"cn-scroll-area-scrollbar flex touch-none p-px transition-colors select-none",
		className
	)}
	{...restProps}
>
	{#snippet children(state)}
		{@render content?.(state)}
		<ScrollAreaThumb
			data-slot="scroll-area-thumb"
			class="cn-scroll-area-thumb relative flex-1 bg-border"
		/>
	{/snippet}
</ScrollAreaScrollbarPrimitive>
