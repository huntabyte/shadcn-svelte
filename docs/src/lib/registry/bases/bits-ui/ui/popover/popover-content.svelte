<script lang="ts">
	import { Popover as PopoverPrimitive } from "bits-ui";
	import { cn, type WithoutChildrenOrChild } from "$lib/utils.js";
	import PopoverPortal from "./popover-portal.svelte";
	import { popoverDirection } from "./popover.svelte";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		dir,
		class: className,
		sideOffset = 4,
		align = "center",
		portalProps,
		...restProps
	}: PopoverPrimitive.ContentProps & {
		portalProps?: WithoutChildrenOrChild<ComponentProps<typeof PopoverPortal>>;
	} = $props();

	const direction = popoverDirection.get();
</script>

<PopoverPortal {...portalProps}>
	<PopoverPrimitive.Content
		dir={dir ?? direction?.()}
		bind:ref
		data-slot="popover-content"
		{sideOffset}
		{align}
		class={cn(
			"cn-popover-content cn-popover-content-logical z-50 w-72 origin-(--bits-popover-content-transform-origin) outline-hidden",
			className
		)}
		{...restProps}
	/>
</PopoverPortal>
