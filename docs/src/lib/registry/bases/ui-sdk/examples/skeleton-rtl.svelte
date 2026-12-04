<script lang="ts">
	import { Skeleton } from "$lib/registry/bases/ui-sdk/ui/skeleton/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			loading: "Loading profile",
		},
		ar: {
			loading: "جارٍ تحميل الملف الشخصي",
		},
		he: {
			loading: "הפרופיל נטען",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} role="status" class="w-fit max-w-full">
	<span class="sr-only">{t.loading}</span>
	<div class="flex items-center gap-4" aria-hidden="true">
		<Skeleton class="size-12 rounded-full" />
		<div class="space-y-2">
			<Skeleton class="h-4 w-[250px]" />
			<Skeleton class="h-4 w-[200px]" />
		</div>
	</div>
</div>
