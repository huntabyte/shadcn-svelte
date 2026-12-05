<script lang="ts">
	import * as Resizable from "$lib/registry/bases/ui-sdk/ui/resizable/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			first: "First panel",
			second: "Second panel",
			resize: "Resize panels",
		},
		ar: {
			first: "اللوحة الأولى",
			second: "اللوحة الثانية",
			resize: "تغيير حجم اللوحتين",
		},
		he: {
			first: "חלונית ראשונה",
			second: "חלונית שנייה",
			resize: "שינוי גודל החלוניות",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Resizable.PaneGroup class="w-full max-w-md rounded-lg border">
		<Resizable.Pane defaultSize={50}>
			<div class="grid h-32 place-items-center">{copy.first}</div>
		</Resizable.Pane>
		<Resizable.Handle withHandle aria-label={copy.resize} />
		<Resizable.Pane defaultSize={50}>
			<div class="grid h-32 place-items-center">{copy.second}</div>
		</Resizable.Pane>
	</Resizable.PaneGroup>
</div>
