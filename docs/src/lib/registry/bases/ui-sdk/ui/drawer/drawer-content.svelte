<script lang="ts">
	import { DrawerContent as Primitive } from "@ui-sdk/svelte/drawer";
	import { cn } from "$lib/utils.js";
	import Overlay from "./drawer-overlay.svelte";
	import SwipeHandle from "./drawer-swipe-handle.svelte";
	import { getDrawerContext } from "./drawer-context.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof Primitive> = $props();
	const drawer = getDrawerContext();
	const swipeAxis = $derived(
		drawer.swipeDirection === "down" || drawer.swipeDirection === "up" ? "y" : "x"
	);
</script>

{#if drawer.modal === true}<Overlay />{/if}
<Primitive
	data-swipe-axis={swipeAxis}
	data-swipe-direction={drawer.swipeDirection}
	data-snap-points={drawer.hasSnapPoints ? "" : undefined}
	class={cn(
		"cn-drawer-popup group/drawer-popup flex min-h-0 flex-col outline-none data-nested-open:overflow-hidden data-nested-open:brightness-95 data-[swipe-axis=x]:h-full data-[swipe-axis=x]:w-3/4 data-[swipe-axis=x]:flex-row data-[swipe-axis=y]:max-h-[calc(100dvh-6rem)] data-[swipe-axis=y]:w-full data-[swipe-axis=x]:sm:max-w-sm",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{#if drawer.showSwipeHandle}<SwipeHandle />{/if}
		<div
			data-slot="drawer-content"
			class="cn-drawer-content-base flex min-h-0 flex-1 flex-col overflow-hidden overscroll-contain rounded-[inherit] transition-opacity duration-300 ease-[cubic-bezier(0.45,1.005,0,1.005)] select-text group-data-dragging/drawer-popup:select-none group-data-nested-open/drawer-popup:opacity-0"
		>
			{@render content?.(state)}
		</div>
	{/snippet}
</Primitive>
