<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";

	const fruits = [
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "blueberry", label: "Blueberry" },
	];

	let value = $state<string | null>(null);
</script>

<Field.Field data-invalid class="w-full max-w-48">
	<Field.Label id="select-invalid-trigger-label" for="select-invalid-trigger">Fruit</Field.Label>
	<Select.Root items={fruits} bind:value>
		<Select.Trigger
			id="select-invalid-trigger"
			aria-labelledby="select-invalid-trigger-label"
			aria-invalid
			aria-describedby="select-invalid-error"
		>
			<Select.Value placeholder="Select a fruit" />
		</Select.Trigger>
		<Select.Content>
			<Select.Group>
				{#each fruits as fruit (fruit.value)}
					<Select.Item value={fruit.value} label={fruit.label}>{fruit.label}</Select.Item>
				{/each}
			</Select.Group>
		</Select.Content>
	</Select.Root>
	<Field.Error id="select-invalid-error">Please select a fruit.</Field.Error>
</Field.Field>
