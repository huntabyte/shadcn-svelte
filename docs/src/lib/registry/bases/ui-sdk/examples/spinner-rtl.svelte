<script lang="ts">
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";
	import { Spinner } from "$lib/registry/bases/ui-sdk/ui/spinner/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			payment: "Processing payment…",
			amount: "$100.00",
		},
		ar: {
			payment: "جارٍ معالجة الدفع…",
			amount: "١٠٠٫٠٠ دولار",
		},
		he: {
			payment: "התשלום בעיבוד…",
			amount: "100.00 דולר",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-xs">
	<div class="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
		<Item.Root variant="muted">
			<Item.Media>
				<Spinner />
			</Item.Media>
			<Item.Content>
				<Item.Title class="line-clamp-1">{t.payment}</Item.Title>
			</Item.Content>
			<Item.Content class="flex-none justify-end">
				<span class="text-sm tabular-nums">{t.amount}</span>
			</Item.Content>
		</Item.Root>
	</div>
</div>
