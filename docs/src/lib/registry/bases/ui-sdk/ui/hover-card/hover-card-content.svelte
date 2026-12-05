<script lang="ts">
	import { HoverCardContent as Primitive } from "@ui-sdk/svelte/hover-card";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "bottom",
		sideOffset = 4,
		align = "center",
		alignOffset = 4,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{side}
	{sideOffset}
	{align}
	{alignOffset}
	class={cn(
		"cn-hover-card-content origin-(--transform-origin) outline-hidden transition-none data-open:data-starting-style:animate-none! data-open:data-starting-style:opacity-0 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
