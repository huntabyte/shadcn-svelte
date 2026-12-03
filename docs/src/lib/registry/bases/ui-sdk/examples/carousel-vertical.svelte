<script lang="ts">
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
</script>

<Carousel.Root aria-label="Featured projects" orientation="vertical" class="w-52">
	<Carousel.Content class="-mt-4 h-48">
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item class="pt-4">
				<div class="flex aspect-square items-center justify-center rounded-lg border text-2xl">
					{slide}
				</div>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
