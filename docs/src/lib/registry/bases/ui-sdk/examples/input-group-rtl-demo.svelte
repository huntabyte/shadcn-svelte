<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				search: "Search…",
				searchLabel: "Search",
				results: "12 results",
			},
			ar: {
				search: "بحث…",
				searchLabel: "بحث",
				results: "١٢ نتيجة",
			},
			he: {
				search: "חיפוש…",
				searchLabel: "חיפוש",
				results: "12 תוצאות",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<InputGroup.Root class="w-full">
		<InputGroup.Input aria-label={text.searchLabel} placeholder={text.search} />
		<InputGroup.Addon>
			<SearchIcon />
		</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">{text.results}</InputGroup.Addon>
	</InputGroup.Root>
</div>
