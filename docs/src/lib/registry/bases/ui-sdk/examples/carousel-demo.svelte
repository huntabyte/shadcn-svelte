<script lang="ts">
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
</script>

<Carousel.Root aria-label="Featured cards" class="w-56">
	<Carousel.Content>
		{#each Array.from({ length: 3 }, (_, index) => index + 1) as slide (slide)}
			<Carousel.Item>
				<div class="flex aspect-square items-center justify-center rounded-lg border text-3xl">
					{slide}
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
