<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
</script>

<Carousel.Root
	aria-label="Featured cards"
	orientation="vertical"
	align="start"
	slidesPerPage="auto"
	class="w-full max-w-xs"
>
	<Carousel.Content class="h-[270px] group-data-vertical/carousel:-mt-1">
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item class="basis-1/2 group-data-vertical/carousel:pt-1">
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex items-center justify-center p-6">
							<span class="text-3xl font-semibold">{slide}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
