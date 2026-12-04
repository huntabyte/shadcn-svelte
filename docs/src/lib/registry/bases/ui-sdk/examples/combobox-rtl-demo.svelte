<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const dir = $derived(locale() === "en" ? "ltr" : "rtl");
	const inputId = $props.id();
	const text = $derived(
		{
			en: {
				technology: "Technology",
				design: "Design",
				business: "Business",
				marketing: "Marketing",
				education: "Education",
				health: "Health",
				categories: "Categories",
				remove: "Remove",
				placeholder: "Add categories",
				empty: "No categories found.",
			},
			ar: {
				technology: "التكنولوجيا",
				design: "التصميم",
				business: "الأعمال",
				marketing: "التسويق",
				education: "التعليم",
				health: "الصحة",
				categories: "الفئات",
				remove: "إزالة",
				placeholder: "أضف فئات",
				empty: "لم يتم العثور على فئات.",
			},
			he: {
				technology: "טכנולוגיה",
				design: "עיצוב",
				business: "עסקים",
				marketing: "שיווק",
				education: "חינוך",
				health: "בריאות",
				categories: "קטגוריות",
				remove: "הסרת",
				placeholder: "הוסף קטגוריות",
				empty: "לא נמצאו קטגוריות.",
			},
		}[locale()]
	);

	const categories = $derived([
		{ value: "technology", label: text.technology },
		{ value: "design", label: text.design },
		{ value: "business", label: text.business },
		{ value: "marketing", label: text.marketing },
		{ value: "education", label: text.education },
		{ value: "health", label: text.health },
	]);

	let selected = $state(["technology"]);
	let anchor = $state<HTMLDivElement | null>(null);
</script>

<Field.Field {dir} lang={locale()} class="w-full max-w-xs">
	<Field.Label for={inputId}>{text.categories}</Field.Label>
	<Combobox.Root multiple autoHighlight bind:value={selected}>
		<Combobox.Chips bind:ref={anchor}>
			{#each selected as value (value)}
				{@const label = categories.find((category) => category.value === value)?.label ?? value}
				<Combobox.Chip {value} removeLabel={`${text.remove} ${label}`}>
					{label}
				</Combobox.Chip>
			{/each}
			<Combobox.ChipsInput id={inputId} placeholder={text.placeholder} />
		</Combobox.Chips>
		<Combobox.Content {anchor} {dir} data-lang={dir === "rtl" ? locale() : undefined}>
			<Combobox.Empty>{text.empty}</Combobox.Empty>
			<Combobox.List>
				{#each categories as { value, label } (value)}
					<Combobox.Item {value} {label}>{label}</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</Field.Field>
