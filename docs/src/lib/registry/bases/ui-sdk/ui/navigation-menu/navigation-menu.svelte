<script lang="ts">
	import { NavigationMenu as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import { cn } from "$lib/utils.js";
	import Positioner from "./navigation-menu-positioner.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		align = "start",
		value = $bindable(),
		viewport = true,
		...props
	}: ComponentProps<typeof Primitive> & {
		align?: ComponentProps<typeof Positioner>["align"];
		viewport?: boolean;
	} = $props();
</script>

<Primitive
	data-viewport={viewport}
	class={cn(
		"cn-navigation-menu group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
		className
	)}
	{...props}
	bind:value
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		{#if viewport}<Positioner {align} />{/if}
	{/snippet}
</Primitive>
