<script lang="ts">
	import { CarouselItem as CarouselItemPrimitive } from "@ui-sdk/svelte/carousel";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof CarouselItemPrimitive> = $props();
</script>

<CarouselItemPrimitive
	data-slot="carousel-item"
	class={cn(
		"min-w-0 shrink-0 grow-0 basis-full group-data-horizontal/carousel:pl-4 group-data-vertical/carousel:pt-4",
		className
	)}
	{...restProps}
/>
