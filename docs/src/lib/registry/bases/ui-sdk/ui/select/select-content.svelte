<script lang="ts">
	import { SelectContent as Primitive } from "@ui-sdk/svelte/select";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "bottom",
		sideOffset = 4,
		align = "center",
		alignOffset = 0,
		alignItemWithTrigger = true,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{side}
	{sideOffset}
	{align}
	{alignOffset}
	{alignItemWithTrigger}
	data-align-trigger={alignItemWithTrigger}
	class={cn(
		"cn-select-content cn-menu-target cn-menu-translucent relative max-h-(--available-height) w-(--anchor-width) origin-(--transform-origin) overflow-x-hidden overflow-y-auto transition-none data-[align-trigger=true]:animate-none data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
