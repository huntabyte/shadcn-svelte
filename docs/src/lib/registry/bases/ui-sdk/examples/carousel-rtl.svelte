<script lang="ts">
	import * as Carousel from "$lib/registry/bases/ui-sdk/ui/carousel/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			featured: "البطاقات المميّزة",
			previous: "البطاقة السابقة",
			next: "البطاقة التالية",
		},
		en: {
			featured: "Featured cards",
			previous: "Previous slide",
			next: "Next slide",
		},
		he: {
			featured: "כרטיסים נבחרים",
			previous: "השקופית הקודמת",
			next: "השקופית הבאה",
		},
	};
	const text = $derived(translations[locale()]);
	const number = $derived(new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale()));
</script>

<div
	dir={locale() === "en" ? "ltr" : "rtl"}
	lang={locale()}
	class="w-full max-w-[12rem] sm:max-w-xs"
>
	<Carousel.Root aria-label={text.featured} class="w-full">
		<Carousel.Content>
			{#each Array.from({ length: 3 }, (_, index) => index + 1) as slide (slide)}
				<Carousel.Item>
					<div class="flex aspect-square items-center justify-center rounded-lg border text-3xl">
						{number.format(slide)}
					</div>
				</Carousel.Item>
			{/each}
		</Carousel.Content>
		<Carousel.Previous aria-label={text.previous} />
		<Carousel.Next aria-label={text.next} />
	</Carousel.Root>
</div>
