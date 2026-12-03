<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const categories = [
		{ value: "technology", label: "التقنية" },
		{ value: "design", label: "التصميم" },
		{ value: "business", label: "الأعمال" },
		{ value: "marketing", label: "التسويق" },
		{ value: "education", label: "التعليم" },
		{ value: "health", label: "الصحة" },
	];

	let selected = $state(["design"]);
	let anchor = $state<HTMLDivElement | null>(null);
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Combobox.Root multiple bind:value={selected}>
		<Combobox.Chips bind:ref={anchor}>
			{#each selected as value (value)}
				<Combobox.Chip {value}>
					{categories.find((category) => category.value === value)?.label}
				</Combobox.Chip>
			{/each}
			<Combobox.ChipsInput aria-label="الفئات" placeholder="أضف فئة" />
		</Combobox.Chips>
		<Combobox.Content {anchor}>
			<Combobox.Empty>لم يتم العثور على فئات.</Combobox.Empty>
			<Combobox.List>
				{#each categories as { value, label } (value)}
					<Combobox.Item {value} {label}>{label}</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>
