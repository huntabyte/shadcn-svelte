<script lang="ts">
	import { CarouselPlayToggle } from "@ui-sdk/svelte/carousel";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<Carousel.Root
	aria-label="Featured cards"
	defaultPlaying
	interval={2000}
	loop
	class="mt-10 w-full max-w-40 sm:max-w-xs"
>
	<CarouselPlayToggle
		class={buttonVariants({ variant: "outline", size: "sm", class: "absolute start-0 -top-10" })}
	>
		{#snippet children({ playing })}
			{playing ? "Pause slides" : "Play slides"}
		{/snippet}
	</CarouselPlayToggle>
	<Carousel.Content>
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item>
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex aspect-square items-center justify-center p-6">
							<span class="text-4xl font-semibold">{slide}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
