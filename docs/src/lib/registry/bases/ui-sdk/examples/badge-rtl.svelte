<script lang="ts">
	import { Badge } from "$lib/registry/bases/ui-sdk/ui/badge/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			default: "شارة",
			secondary: "ثانوية",
			destructive: "حذف",
			outline: "محددة",
		},
		en: {
			default: "Badge",
			secondary: "Secondary",
			destructive: "Destructive",
			outline: "Outline",
		},
		he: {
			default: "תג",
			secondary: "משני",
			destructive: "פעולת מחיקה",
			outline: "מסגרת",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<div class="flex w-full flex-wrap justify-center gap-2">
		<Badge>{text.default}</Badge>
		<Badge variant="secondary">{text.secondary}</Badge>
		<Badge variant="destructive">{text.destructive}</Badge>
		<Badge variant="outline">{text.outline}</Badge>
	</div>
</div>
