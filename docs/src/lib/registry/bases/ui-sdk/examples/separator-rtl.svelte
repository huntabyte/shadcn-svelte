<script lang="ts">
	import { Separator } from "$lib/registry/bases/ui-sdk/ui/separator/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			subtitle: "The foundation for your design system",
			description: "A set of components you can customize, extend, and build on.",
		},
		ar: {
			subtitle: "أساس نظام التصميم الخاص بك",
			description:
				"A set of beautifully designed components that you can customize, extend, and build on.",
		},
		he: {
			subtitle: "הבסיס למערכת העיצוב שלכם",
			description: "ערכת רכיבים שאפשר להתאים, להרחיב ולבנות עליה.",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<div class="flex max-w-sm flex-col gap-4 text-sm">
		<div class="flex flex-col gap-1.5">
			<div class="leading-none font-medium">shadcn/ui</div>
			<div class="text-muted-foreground">{t.subtitle}</div>
		</div>
		<Separator />
		<div>
			{t.description}
		</div>
	</div>
</div>
