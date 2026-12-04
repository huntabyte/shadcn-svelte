<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const frameworks = ["Next.js", "SvelteKit", "Nuxt.js", "Remix", "Astro"];
</script>

<Combobox.Root defaultValue={frameworks[0]}>
	<Combobox.Input aria-label="Framework" placeholder="Select a framework" showClear />
	<Combobox.Content>
		<Combobox.Empty>No items found.</Combobox.Empty>
		<Combobox.List>
			{#each frameworks as framework (framework)}
				<Combobox.Item value={framework}>{framework}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
