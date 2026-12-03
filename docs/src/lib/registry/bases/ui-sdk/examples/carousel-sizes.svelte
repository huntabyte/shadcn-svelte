<script lang="ts">
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
</script>

<Carousel.Root aria-label="Featured projects" slidesPerPage="auto" class="w-full max-w-sm">
	<Carousel.Content class="-ms-4">
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item class="basis-1/2 ps-4 md:basis-1/3">
				<div class="flex aspect-square items-center justify-center rounded-lg border text-2xl">
					{slide}
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
