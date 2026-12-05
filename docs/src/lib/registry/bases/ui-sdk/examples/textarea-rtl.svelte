<script lang="ts">
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			message: "Write your message here.",
			label: "Message",
		},
		ar: {
			message: "اكتب رسالتك هنا.",
			label: "الرسالة",
		},
		he: {
			message: "כתוב כאן את ההודעה שלך.",
			label: "הודעה",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-xs">
	<Textarea aria-label={t.label} placeholder={t.message} />
</div>
