<script lang="ts">
	import * as HoverCard from "$lib/registry/bases/ui-sdk/ui/hover-card/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				preview: "Preview Svelte’s profile",
				description: "Tools for building fast, interactive web apps.",
				joined: "Joined December 2021",
			},
			ar: {
				preview: "معاينة حساب Svelte",
				description: "أدوات لبناء تطبيقات ويب سريعة وتفاعلية.",
				joined: "انضم في ديسمبر ٢٠٢١",
			},
			he: {
				preview: "תצוגה מקדימה של הפרופיל של Svelte",
				description: "כלים לבניית יישומי אינטרנט מהירים ואינטראקטיביים.",
				joined: "הצטרף בדצמבר 2021",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<HoverCard.Root delay={10} closeDelay={100}>
		<HoverCard.Trigger href="https://svelte.dev" class={buttonVariants({ variant: "link" })}
			>{text.preview}</HoverCard.Trigger
		>
		<HoverCard.Content class="flex w-64 flex-col gap-0.5">
			<div class="font-semibold">@sveltejs</div>
			<div>{text.description}</div>
			<div class="mt-1 text-xs text-muted-foreground">{text.joined}</div>
		</HoverCard.Content>
	</HoverCard.Root>
</div>
