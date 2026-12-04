<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import UnderlineIcon from "@lucide/svelte/icons/underline";
	import * as ToggleGroup from "$lib/registry/bases/ui-sdk/ui/toggle-group/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			bold: "Bold",
			italic: "Italic",
			strikethrough: "Strikethrough",
		},
		ar: {
			bold: "خط عريض",
			italic: "خط مائل",
			strikethrough: "خط يتوسط النص",
		},
		he: {
			bold: "מודגש",
			italic: "נטוי",
			strikethrough: "קו חוצה",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<ToggleGroup.Root variant="outline" multiple>
		<ToggleGroup.Item value="bold" aria-label={t.bold}>
			<BoldIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="italic" aria-label={t.italic}>
			<ItalicIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="strikethrough" aria-label={t.strikethrough}>
			<UnderlineIcon />
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</div>
