<script lang="ts">
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Carousel from "$lib/registry/bases/bits-ui/ui/carousel/index.js";
</script>

<Carousel.Root
	opts={{
		align: "start",
	}}
	class="w-full max-w-[12rem] sm:max-w-xs md:max-w-sm"
>
	<Carousel.Content>
		{#each Array(5) as _, i (i)}
			<Carousel.Item class="basis-1/2 lg:basis-1/3">
				<div class="p-1">
					<Card.Root>
						<Card.Content class="flex aspect-square items-center justify-center p-6">
							<span class="text-3xl font-semibold">{i + 1}</span>
						</Card.Content>
					</Card.Root>
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
