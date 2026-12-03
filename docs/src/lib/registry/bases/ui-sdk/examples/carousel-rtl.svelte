<script lang="ts">
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
	const number = new Intl.NumberFormat("ar-EG");
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Carousel.Root aria-label="البطاقات المميّزة" class="w-56">
		<Carousel.Content>
			{#each Array.from({ length: 3 }, (_, index) => index + 1) as slide (slide)}
				<Carousel.Item>
					<div class="flex aspect-square items-center justify-center rounded-lg border text-3xl">
						{number.format(slide)}
					</div>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
		<Carousel.Previous aria-label="البطاقة السابقة" />
		<Carousel.Next aria-label="البطاقة التالية" />
	</Carousel.Root>
</div>
