<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	const items = ["Apple", "Banana", "Orange"];
</script>

<Combobox.Root defaultValue="Apple">
	<Combobox.Input showClear aria-label="Fruit" placeholder="Select a fruit" />
	<Combobox.Content>
		<Combobox.Empty>No fruit found.</Combobox.Empty>
		<Combobox.List>
			{#each items as item (item)}
				<Combobox.Item value={item} label={item}>{item}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
