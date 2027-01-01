<script lang="ts">
	import { TooltipContent as Primitive } from "@ui-sdk/svelte/tooltip";
	import { TooltipArrow } from "@ui-sdk/svelte/tooltip";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		side = "top",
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
		"cn-tooltip-content w-fit max-w-xs origin-(--transform-origin) bg-foreground text-background data-open:data-starting-style:animate-none! data-open:data-starting-style:opacity-0 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<TooltipArrow
			class="cn-tooltip-arrow bg-foreground fill-foreground data-[side=bottom]:top-1 data-[side=left]:top-1/2! data-[side=left]:-right-1 data-[side=left]:-translate-y-1/2 data-[side=right]:top-1/2! data-[side=right]:-left-1 data-[side=right]:-translate-y-1/2 data-[side=top]:-bottom-2.5"
		/>
	{/snippet}
</Primitive>
