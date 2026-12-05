<script lang="ts">
	import { Separator as SeparatorPrimitive } from "@ui-sdk/svelte/separator";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		ref = $bindable(null),
		orientation = "horizontal",
		"data-slot": dataSlot = "separator",
		...restProps
	}: ComponentProps<typeof SeparatorPrimitive> & { ref?: HTMLDivElement | null } = $props();
</script>

<SeparatorPrimitive
	data-slot={dataSlot}
	{orientation}
	data-horizontal={orientation === "horizontal" ? "" : undefined}
	data-vertical={orientation === "vertical" ? "" : undefined}
	class={cn(
		"shrink-0 bg-border data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch",
		className
	)}
	{...restProps}
>
	{#snippet render({ props, state, children })}
		<div bind:this={ref} {...props}>
			{@render children?.(state)}
		</div>
	{/snippet}
</SeparatorPrimitive>
