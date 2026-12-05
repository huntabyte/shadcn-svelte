<script lang="ts">
	import { ScrollArea as ScrollAreaPrimitive } from "@ui-sdk/svelte/scroll-area";
	import { ScrollAreaCorner, ScrollAreaViewport } from "@ui-sdk/svelte/scroll-area";
	import { cn } from "$lib/utils.js";
	import Scrollbar from "./scroll-area-scrollbar.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		orientation = "vertical",
		viewportProps,
		scrollbarXClasses,
		scrollbarYClasses,
		children: content,
		...restProps
	}: ComponentProps<typeof ScrollAreaPrimitive> & {
		orientation?: "vertical" | "horizontal" | "both";
		viewportProps?: Omit<ComponentProps<typeof ScrollAreaViewport>, "class" | "children">;
		scrollbarXClasses?: string;
		scrollbarYClasses?: string;
	} = $props();
</script>

<ScrollAreaPrimitive
	data-slot="scroll-area"
	class={cn("cn-scroll-area relative", className)}
	{...restProps}
>
	{#snippet children(state)}
		<ScrollAreaViewport
			{...viewportProps}
			data-slot="scroll-area-viewport"
			class="cn-scroll-area-viewport size-full rounded-[inherit] transition-[color,box-shadow] outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1"
			>{@render content?.(state)}</ScrollAreaViewport
		>
		{#if orientation === "vertical" || orientation === "both"}
			<Scrollbar orientation="vertical" class={scrollbarYClasses} />
		{/if}
		{#if orientation === "horizontal" || orientation === "both"}
			<Scrollbar orientation="horizontal" class={scrollbarXClasses} />
		{/if}
		<ScrollAreaCorner />
	{/snippet}
</ScrollAreaPrimitive>
