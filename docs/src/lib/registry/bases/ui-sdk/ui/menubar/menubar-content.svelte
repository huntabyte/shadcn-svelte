<script lang="ts">
	import { MenuContent as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "bottom",
		align = "start",
		sideOffset = 8,
		alignOffset = -4,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{side}
	{align}
	{sideOffset}
	{alignOffset}
	class={cn(
		"cn-dropdown-menu-content cn-menu-target cn-menu-translucent cn-menubar-content cn-menu-target cn-menu-translucent max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto transition-none outline-none data-open:data-starting-style:animate-none! data-open:data-starting-style:opacity-0 data-closed:overflow-hidden data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
