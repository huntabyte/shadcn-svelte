<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const items = [
		{ value: "apple", label: "تفاح" },
		{ value: "banana", label: "موز" },
		{ value: "orange", label: "برتقال" },
	];
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Select.Root {items} defaultValue="apple">
		<Select.Trigger aria-label="الفاكهة" class="w-48">
			<Select.Value />
		</Select.Trigger>
		<Select.Content>
			<Select.List>
				{#each items as item (item.value)}
					<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
				{/each}
			</Select.List>
		</Select.Content>
	</Select.Root>
</div>
