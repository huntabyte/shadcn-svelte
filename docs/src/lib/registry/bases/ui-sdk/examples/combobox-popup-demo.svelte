<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	const items = ["Apple", "Banana", "Orange"];
</script>

<Combobox.Root>
	<Combobox.Trigger aria-label="Fruit" class="rounded-md border px-3 py-2"
		><Combobox.Value /></Combobox.Trigger
	>
	<Combobox.Content>
		<Combobox.Input aria-label="Find a fruit" showTrigger={false} />
		<Combobox.Empty>No fruit found.</Combobox.Empty>
		<Combobox.List>
			{#each items as item (item)}
				<Combobox.Item value={item} label={item}>{item}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
