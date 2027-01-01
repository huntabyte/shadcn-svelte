<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
</script>

<Carousel.Root
	aria-label="Featured cards"
	slidesPerPage="auto"
	class="w-full max-w-[12rem] sm:max-w-xs md:max-w-sm"
>
	<Carousel.Content class="group-data-horizontal/carousel:-ms-1">
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item class="basis-1/2 group-data-horizontal/carousel:ps-1 lg:basis-1/3">
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex aspect-square items-center justify-center p-6">
							<span class="text-2xl font-semibold">{slide}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
