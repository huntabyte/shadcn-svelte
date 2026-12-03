<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { Switch } from "$lib/registry/bases/ui-sdk/ui/switch/index.js";

	const id = $props.id();
	const items = [
		{ value: null, label: "Select a fruit" },
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "blueberry", label: "Blueberry" },
		{ value: "grapes", label: "Grapes" },
		{ value: "pineapple", label: "Pineapple" },
	];

	let alignItemWithTrigger = $state(true);
</script>

<Field.Group class="w-full max-w-xs">
	<Field.Field orientation="horizontal">
		<Field.Content>
			<Field.Label for={id}>Align Item</Field.Label>
			<Field.Description>Align the selected option with the trigger.</Field.Description>
		</Field.Content>
		<Switch {id} bind:checked={alignItemWithTrigger} />
	</Field.Field>
	<Field.Field>
		<Select.Root {items} defaultValue="banana">
			<Select.Trigger aria-label="Compare Select alignment" class="w-full"
				><Select.Value /></Select.Trigger
			>
			<Select.Content {alignItemWithTrigger}>
				<Select.Group>
					{#each items as item (item.value)}
						<Select.Item value={item.value} label={item.label}>{item.label}</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
	</Field.Field>
</Field.Group>
