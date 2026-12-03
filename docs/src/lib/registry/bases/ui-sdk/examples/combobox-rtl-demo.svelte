<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const items = [
		{ value: "apple", label: "Apple" },
		{ value: "banana", label: "Banana" },
		{ value: "orange", label: "Orange" },
	];
</script>

<div dir="rtl" class="w-full">
	<Combobox.Root>
		<Combobox.Input aria-label="Fruit" placeholder="Find a fruit" />
		<Combobox.Content>
			<Combobox.Empty>No fruit found.</Combobox.Empty>
			<Combobox.List>
				{#each items as item (item.value)}
					<Combobox.Item value={item.value} label={item.label}>{item.label}</Combobox.Item>
				{/each}
			</Combobox.List>
		</Combobox.Content>
	</Combobox.Root>
</div>
