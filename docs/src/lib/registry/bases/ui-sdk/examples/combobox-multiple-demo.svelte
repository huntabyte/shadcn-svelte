<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
	let value = $state<string[]>([frameworks[0]]);
	let anchor = $state<HTMLDivElement | null>(null);
</script>

<Combobox.Root multiple autoHighlight bind:value>
	<Combobox.Chips bind:ref={anchor} class="w-full max-w-xs">
		{#each value as framework (framework)}
			<Combobox.Chip value={framework}>{framework}</Combobox.Chip>
		{/each}
		<Combobox.ChipsInput aria-label="Frameworks" />
	</Combobox.Chips>
	<Combobox.Content {anchor}>
		<Combobox.Empty>No items found.</Combobox.Empty>
		<Combobox.List>
			{#each frameworks as framework (framework)}
				<Combobox.Item value={framework}>{framework}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
