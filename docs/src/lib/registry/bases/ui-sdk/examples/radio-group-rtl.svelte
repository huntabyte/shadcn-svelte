<script lang="ts">
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			density: "Display density",
			default: "Default",
			comfortable: "Comfortable",
			compact: "Compact",
		},
		ar: {
			density: "كثافة العرض",
			default: "افتراضي",
			comfortable: "مريح",
			compact: "مضغوط",
		},
		he: {
			density: "צפיפות תצוגה",
			default: "ברירת מחדל",
			comfortable: "מרווח",
			compact: "קומפקטי",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit max-w-full">
	<RadioGroup.Root aria-label={copy.density} defaultValue="comfortable" class="w-fit">
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="default" id="rtl-spacing-1-rtl" />
			<Label for="rtl-spacing-1-rtl">{copy.default}</Label>
		</div>
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="comfortable" id="rtl-spacing-2-rtl" />
			<Label for="rtl-spacing-2-rtl">{copy.comfortable}</Label>
		</div>
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="compact" id="rtl-spacing-3-rtl" />
			<Label for="rtl-spacing-3-rtl">{copy.compact}</Label>
		</div>
	</RadioGroup.Root>
</div>
