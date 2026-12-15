<script lang="ts">
	import { Progress, ProgressLabel } from "$lib/registry/bases/ui-sdk/ui/progress/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const value = 56;

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			upload: "Upload progress",
		},
		ar: {
			upload: "تقدّم الرفع",
		},
		he: {
			upload: "התקדמות ההעלאה",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
	const format = $derived(
		new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale(), { style: "percent" })
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<div class="mb-2 flex justify-between text-sm" aria-hidden="true">
		<span>{copy.upload}</span>
		<span>{format.format(value / 100)}</span>
	</div>
	<Progress {value} max={100} aria-valuetext={format.format(value / 100)}>
		<ProgressLabel class="sr-only">{copy.upload}</ProgressLabel>
	</Progress>
</div>
