<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			help: "Show information",
			add: "Add to library",
		},
		ar: {
			help: "عرض المعلومات",
			add: "إضافة إلى المكتبة",
		},
		he: {
			help: "הצגת מידע",
			add: "הוספה לספרייה",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<Tooltip.Root>
		<Tooltip.Trigger class={buttonVariants({ variant: "outline" })}>{t.help}</Tooltip.Trigger>
		<Tooltip.Content>
			<p>{t.add}</p>
		</Tooltip.Content>
	</Tooltip.Root>
</div>
