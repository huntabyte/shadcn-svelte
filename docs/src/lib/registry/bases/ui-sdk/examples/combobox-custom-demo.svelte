<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";

	const countries = [
		{ code: "ar", label: "Argentina", continent: "South America" },
		{ code: "au", label: "Australia", continent: "Oceania" },
		{ code: "br", label: "Brazil", continent: "South America" },
		{ code: "ca", label: "Canada", continent: "North America" },
		{ code: "cn", label: "China", continent: "Asia" },
		{ code: "co", label: "Colombia", continent: "South America" },
		{ code: "eg", label: "Egypt", continent: "Africa" },
		{ code: "fr", label: "France", continent: "Europe" },
		{ code: "de", label: "Germany", continent: "Europe" },
		{ code: "it", label: "Italy", continent: "Europe" },
		{ code: "jp", label: "Japan", continent: "Asia" },
		{ code: "ke", label: "Kenya", continent: "Africa" },
		{ code: "mx", label: "Mexico", continent: "North America" },
		{ code: "nz", label: "New Zealand", continent: "Oceania" },
		{ code: "ng", label: "Nigeria", continent: "Africa" },
		{ code: "za", label: "South Africa", continent: "Africa" },
		{ code: "kr", label: "South Korea", continent: "Asia" },
		{ code: "gb", label: "United Kingdom", continent: "Europe" },
		{ code: "us", label: "United States", continent: "North America" },
	];
</script>

<Combobox.Root>
	<Combobox.Input aria-label="Country" placeholder="Search countries..." />
	<Combobox.Content>
		<Combobox.Empty>No countries found.</Combobox.Empty>
		<Combobox.List>
			{#each countries as country (country.code)}
				<Combobox.Item value={country.code} label={country.label}>
					<Item.Root size="xs" class="p-0">
						<Item.Content>
							<Item.Title class="whitespace-nowrap">{country.label}</Item.Title>
							<Item.Description>{country.continent} ({country.code})</Item.Description>
						</Item.Content>
					</Item.Root>
				</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
