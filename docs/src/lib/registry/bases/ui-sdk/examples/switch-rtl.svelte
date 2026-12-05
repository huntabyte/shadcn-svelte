<script lang="ts">
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { Switch } from "$lib/registry/bases/ui-sdk/ui/switch/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			airplane: "Airplane mode",
		},
		ar: {
			airplane: "وضع الطيران",
		},
		he: {
			airplane: "מצב טיסה",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<div class="flex items-center gap-2">
		<Switch id="airplane-mode-rtl" />
		<Label for="airplane-mode-rtl">{t.airplane}</Label>
	</div>
</div>
