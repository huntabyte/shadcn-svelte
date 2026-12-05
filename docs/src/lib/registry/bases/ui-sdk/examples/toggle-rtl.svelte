<script lang="ts">
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Toggle } from "$lib/registry/bases/ui-sdk/ui/toggle/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			action: "Save bookmark",
			bookmark: "Bookmark",
		},
		ar: {
			action: "حفظ الإشارة المرجعية",
			bookmark: "إشارة مرجعية",
		},
		he: {
			action: "שמירה בסימניות",
			bookmark: "סימנייה",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Toggle aria-label={t.action} size="sm" variant="outline">
		<BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
		{t.bookmark}
	</Toggle>
</div>
