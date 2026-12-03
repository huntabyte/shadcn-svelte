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
		"cn-dropdown-menu-content cn-dropdown-menu-sub-content cn-menu-target cn-menu-translucent cn-menubar-sub-content cn-menu-target cn-menu-translucent max-h-(--available-height) w-auto origin-(--transform-origin) overflow-x-hidden overflow-y-auto outline-none data-closed:overflow-hidden data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
