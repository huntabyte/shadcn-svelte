<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				apiKey: "API key",
				description: "Your API key is encrypted and stored securely.",
			},
			ar: {
				apiKey: "مفتاح واجهة البرمجة",
				description: "يُشفّر مفتاح واجهة البرمجة ويُخزّن بأمان.",
			},
			he: {
				apiKey: "מפתח API",
				description: "מפתח ה־API מוצפן ונשמר באופן מאובטח.",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<Field.Field>
		<Field.Label for="input-demo-api-key-rtl">{text.apiKey}</Field.Label>
		<Input id="input-demo-api-key-rtl" type="password" placeholder="sk-..." />
		<Field.Description>{text.description}</Field.Description>
	</Field.Field>
</div>
