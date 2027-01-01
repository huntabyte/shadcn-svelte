<script lang="ts">
	import { Carousel as CarouselPrimitive } from "@ui-sdk/svelte/carousel";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		orientation = "horizontal",
		page = $bindable(),
		playing = $bindable(),
		...restProps
	}: ComponentProps<typeof CarouselPrimitive> = $props();
</script>

<CarouselPrimitive
	data-slot="carousel"
	{orientation}
	data-horizontal={orientation === "horizontal" ? "" : undefined}
	data-vertical={orientation === "vertical" ? "" : undefined}
	bind:page
	bind:playing
	class={cn("group/carousel relative", className)}
	{...restProps}
/>
