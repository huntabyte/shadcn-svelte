<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const items = ["Apple", "Banana", "Orange"];
	let value = $state<string[]>(["Apple"]);
	let anchor = $state<HTMLDivElement | null>(null);
</script>

<Combobox.Root multiple bind:value>
	<Combobox.Chips bind:ref={anchor}>
		{#each value as item (item)}
			<Combobox.Chip value={item}>{item}</Combobox.Chip>
		{/each}
		<Combobox.ChipsInput aria-label="Fruit" placeholder="Add fruit" />
	</Combobox.Chips>
	<Combobox.Content {anchor}>
		<Combobox.Empty>No fruit found.</Combobox.Empty>
		<Combobox.List>
			{#each items as item (item)}
				<Combobox.Item value={item} label={item}>{item}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
