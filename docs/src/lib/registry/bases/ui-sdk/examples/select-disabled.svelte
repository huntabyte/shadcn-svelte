<script lang="ts">
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const fruits = [
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "blueberry", label: "Blueberry" },
		{ value: "grapes", label: "Grapes", disabled: true },
		{ value: "pineapple", label: "Pineapple" },
	];

	let value = $state<string | null>(null);
</script>

<Select.Root items={fruits} bind:value disabled>
	<Select.Trigger aria-label="Available options" class="w-full max-w-48">
		<Select.Value placeholder="Select a fruit" />
	</Select.Trigger>
	<Select.Content>
		<Select.Group>
			{#each fruits as fruit (fruit.value)}
				<Select.Item value={fruit.value} label={fruit.label} disabled={fruit.disabled}>
					{fruit.label}
				</Select.Item>
			{/each}
		</Select.Group>
	</Select.Content>
</Select.Root>
