<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	const items = ["Apple", "Banana", "Orange"];
</script>

<Combobox.Root>
	<Combobox.Input aria-label="Fruit" placeholder="Select a fruit" />
	<Combobox.Content>
		<Combobox.Empty>No fruit found.</Combobox.Empty>
		<Combobox.List>
			<Combobox.Group>
				<Combobox.Label>Fruit</Combobox.Label>
				{#each items as item (item)}
					<Combobox.Item value={item} label={item}>{item}</Combobox.Item>
				{/each}
			</Combobox.Group>
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
