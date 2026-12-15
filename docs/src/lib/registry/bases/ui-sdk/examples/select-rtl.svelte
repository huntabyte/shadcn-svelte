<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			placeholder: "Select a fruit",
			groups: ["Fruits", "Vegetables"],
			apples: "Apple",
			bananas: "Banana",
			blueberries: "Blueberry",
			grapes: "Grapes",
			pineapple: "Pineapple",
			carrot: "Carrot",
			broccoli: "Broccoli",
			spinach: "Spinach",
		},
		ar: {
			placeholder: "اختر فاكهة",
			groups: ["الفواكه", "الخضروات"],
			apples: "تفاح",
			bananas: "موز",
			blueberries: "توت أزرق",
			grapes: "عنب",
			pineapple: "أناناس",
			carrot: "جزر",
			broccoli: "بروكلي",
			spinach: "سبانخ",
		},
		he: {
			placeholder: "בחר פרי",
			groups: ["פירות", "ירקות"],
			apples: "תפוח",
			bananas: "בננה",
			blueberries: "אוכמניות",
			grapes: "ענבים",
			pineapple: "אננס",
			carrot: "גזר",
			broccoli: "ברוקולי",
			spinach: "תרד",
		},
	};
	const t = $derived(translations[locale()]);
	const groups = $derived([
		{
			id: "fruit",
			label: t.groups[0],
			options: [
				{ value: "apple", label: t.apples },
				{ value: "banana", label: t.bananas },
				{ value: "blueberry", label: t.blueberries },
				{ value: "grapes", label: t.grapes },
				{ value: "pineapple", label: t.pineapple },
			],
		},
		{
			id: "vegetables",
			label: t.groups[1],
			options: [
				{ value: "carrot", label: t.carrot },
				{ value: "broccoli", label: t.broccoli },
				{ value: "spinach", label: t.spinach },
			],
		},
	]);
	const items = $derived(groups.flatMap((group) => group.options));
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()}>
	<Select.Root {items} placeholder={t.placeholder}>
		<Select.Trigger aria-label={t.placeholder} class="w-32">
			<Select.Value />
		</Select.Trigger>
		<Select.Content>
			{#each groups as group, index (group.id)}
				{#if index > 0}
					<Select.Separator />
				{/if}
				<Select.Group>
					<Select.Label>{group.label}</Select.Label>
					{#each group.options as item (item.value)}
						<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
					{/each}
				</Select.Group>
			{/each}
		</Select.Content>
	</Select.Root>
</div>
