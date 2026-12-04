<script lang="ts">
	import { PopoverContent as Primitive } from "@ui-sdk/svelte/popover";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "bottom",
		sideOffset = 4,
		align = "center",
		alignOffset = 0,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{side}
	{sideOffset}
	{align}
	{alignOffset}
	class={cn(
		"cn-popover-content w-72 origin-(--transform-origin) outline-hidden transition-none data-open:data-starting-style:animate-none! data-open:data-starting-style:opacity-0 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
