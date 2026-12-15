<script lang="ts">
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			terms: "I agree to the terms and conditions",
		},
		ar: {
			terms: "أوافق على الشروط والأحكام",
		},
		he: {
			terms: "אני מסכים לתנאים ולהגבלות",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit">
	<div class="flex gap-2">
		<Checkbox id="terms-rtl" />
		<Label for="terms-rtl">{copy.terms}</Label>
	</div>
</div>
