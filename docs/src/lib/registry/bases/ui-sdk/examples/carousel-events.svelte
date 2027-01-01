<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
	let page = $state(1);
	let settledPage = $state(1);
</script>

<Carousel.Root
	aria-label="Featured projects"
	bind:page
	onPageChangeComplete={(next) => (settledPage = next)}
	class="w-48"
>
	<Carousel.Content>
		{#each [1, 2, 3, 4, 5] as slide (slide)}
			<Carousel.Item>
				<Card.Root class="m-px">
					<Card.Content class="flex aspect-square items-center justify-center p-6">
						<span class="text-4xl font-semibold">{slide}</span>
					</Card.Content>
				</Card.Root>
			</Carousel.Item>
		{/each}
	</Carousel.Content>
	<Carousel.Previous />
	<Carousel.Next />
</Carousel.Root>
<p class="mt-4 text-center text-sm text-muted-foreground">
	Page {page} of 5 · settled on {settledPage}
</p>
