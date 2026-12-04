<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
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
				placeholder: "Add a category",
				empty: "No categories found.",
			},
			ar: {
				technology: "التقنية",
				design: "التصميم",
				business: "الأعمال",
				marketing: "التسويق",
				education: "التعليم",
				health: "الصحة",
				categories: "الفئات",
				placeholder: "أضف فئة",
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
				placeholder: "הוספת קטגוריה",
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

	let selected = $state(["design"]);
	let anchor = $state<HTMLDivElement | null>(null);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-xs">
	<Combobox.Root multiple bind:value={selected}>
		<Combobox.Chips bind:ref={anchor}>
			{#each selected as value (value)}
				<Combobox.Chip {value}>
					{categories.find((category) => category.value === value)?.label}
				</Combobox.Chip>
			{/each}
			<Combobox.ChipsInput aria-label={text.categories} placeholder={text.placeholder} />
		</Combobox.Chips>
		<Combobox.Content {anchor}>
			<Combobox.Empty>{text.empty}</Combobox.Empty>
			<Combobox.List>
				{#each categories as { value, label } (value)}
					<Combobox.Item {value} {label}>{label}</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>
