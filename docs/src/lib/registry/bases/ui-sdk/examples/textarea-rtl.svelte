<script lang="ts">
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			message: "Write your message here.",
		},
		ar: {
			message: "اكتب رسالتك هنا.",
		},
		he: {
			message: "כתוב כאן את ההודעה שלך.",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Textarea placeholder={t.message} />
</div>
