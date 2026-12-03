<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const items = [
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "orange", label: "Orange" },
	];
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Select.Root {items} defaultValue="apple">
		<Select.Trigger aria-label="Fruit" class="w-48">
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
