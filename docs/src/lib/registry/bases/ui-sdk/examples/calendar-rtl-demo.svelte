<script lang="ts">
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			choose: "اختر تاريخًا",
		},
		en: {
			choose: "Choose a date",
		},
		he: {
			choose: "בחירת תאריך",
		},
	};
	const text = $derived(translations[locale()]);
	const calendarLocale = { en: "en-US", ar: "ar-EG-u-ca-gregory", he: "he-IL-u-ca-gregory" };
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit">
	<Calendar locale={calendarLocale[locale()]} aria-label={text.choose} class="rounded-lg border" />
</div>
