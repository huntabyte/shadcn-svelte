<script lang="ts">
	import { MenuSubContent as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "end",
		align = "start",
		sideOffset = 0,
		alignOffset = -3,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{side}
	{align}
	{sideOffset}
	{alignOffset}
	class={cn(
		"cn-context-menu-content cn-context-menu-subcontent cn-menu-target cn-menu-translucent max-h-(--available-height) origin-(--transform-origin) overflow-x-hidden overflow-y-auto transition-none outline-none data-open:data-starting-style:animate-none! data-open:data-starting-style:opacity-0 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
