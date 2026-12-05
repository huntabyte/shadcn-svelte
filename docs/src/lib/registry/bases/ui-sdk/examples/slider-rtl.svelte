<script lang="ts">
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			volume: "Volume",
		},
		ar: {
			volume: "مستوى الصوت",
		},
		he: {
			volume: "עוצמת קול",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-xs">
	<Slider defaultValue={50} aria-label={t.volume} class="w-full max-w-xs" />
</div>
