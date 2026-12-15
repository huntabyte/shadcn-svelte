<script lang="ts">
	import { Resizable as ResizablePrimitive } from "@ui-sdk/svelte/resizable";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		layout = $bindable(),
		orientation = "horizontal",
		...restProps
	}: ComponentProps<typeof ResizablePrimitive> = $props();
</script>

<ResizablePrimitive
	data-slot="resizable-pane-group"
	bind:layout
	{orientation}
	data-vertical={orientation === "vertical" ? "" : undefined}
	class={cn("cn-resizable-panel-group flex h-full w-full data-vertical:flex-col", className)}
	{...restProps}
/>
