<script lang="ts">
	import { LinkPreview as HoverCardPrimitive } from "bits-ui";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";
	import HoverCardPortal from "./hover-card-portal.svelte";
	import { hoverCardDirection } from "./hover-card.svelte";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		dir,
		class: className,
		side = "bottom",
		sideOffset = 4,
		align = "center",
		portalProps,
		...restProps
	}: HoverCardPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof HoverCardPortal>>;
	} = $props();

	const direction = hoverCardDirection.get();
</script>

<HoverCardPortal {...portalProps}>
	<HoverCardPrimitive.Content
		dir={dir ?? direction?.()}
		bind:ref
		data-slot="hover-card-content"
		{side}
		{sideOffset}
		{align}
		class={cn(
			"cn-hover-card-content z-50 origin-(--bits-link-preview-content-transform-origin) outline-hidden",
			className
		)}
		{...restProps}
	/>
</HoverCardPortal>
