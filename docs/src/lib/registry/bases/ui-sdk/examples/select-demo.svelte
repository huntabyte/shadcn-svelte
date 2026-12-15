<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const items = [
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "blueberry", label: "Blueberry" },
		{ value: "grapes", label: "Grapes" },
		{ value: "pineapple", label: "Pineapple" },
	];
</script>

<Select.Root {items} placeholder="Select a fruit">
	<Select.Trigger aria-label="Fruit" class="w-full max-w-48">
		<Select.Value />
	</Select.Trigger>
	<Select.Content>
		<Select.Group>
			<Select.Label>Fruits</Select.Label>
			{#each items as item (item.value)}
				<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
