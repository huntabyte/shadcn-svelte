<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			fruit: "Fruit",
			apple: "Apple",
			banana: "Banana",
			orange: "Orange",
		},
		ar: {
			fruit: "الفاكهة",
			apple: "تفاح",
			banana: "موز",
			orange: "برتقال",
		},
		he: {
			fruit: "פרי",
			apple: "תפוח",
			banana: "בננה",
			orange: "תפוז",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
	const items = $derived([
		{ value: "apple", label: copy.apple },
		{ value: "banana", label: copy.banana },
		{ value: "orange", label: copy.orange },
	]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Select.Root {items} defaultValue="apple">
		<Select.Trigger aria-label={copy.fruit} class="w-48">
			<Select.Value />
		</Select.Trigger>
		<Select.Content>
			<Select.Group aria-label={copy.fruit}>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
</div>
