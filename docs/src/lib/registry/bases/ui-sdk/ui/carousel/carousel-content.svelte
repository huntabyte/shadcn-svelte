<script lang="ts">
	import { CarouselContent, CarouselViewport } from "@ui-sdk/svelte/carousel";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof CarouselContent> = $props();
</script>

<CarouselViewport class="overflow-hidden outline-none">
	<CarouselContent
		data-slot="carousel-content"
		class={cn(
			"flex group-data-horizontal/carousel:-ml-4 group-data-vertical/carousel:-mt-4 group-data-vertical/carousel:flex-col",
			className
		)}
		{...props}
	/>
</CarouselViewport>
