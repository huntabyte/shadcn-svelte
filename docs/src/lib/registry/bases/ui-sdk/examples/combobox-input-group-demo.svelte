<script lang="ts">
	import GlobeIcon from "@lucide/svelte/icons/globe";
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	import { InputGroupAddon } from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";

	const timezones = [
		{
			label: "Americas",
			items: [
				"(GMT-5) New York",
				"(GMT-8) Los Angeles",
				"(GMT-6) Chicago",
				"(GMT-5) Toronto",
				"(GMT-8) Vancouver",
				"(GMT-3) São Paulo",
			],
		},
		{
			label: "Europe",
			items: [
				"(GMT+0) London",
				"(GMT+1) Paris",
				"(GMT+1) Berlin",
				"(GMT+1) Rome",
				"(GMT+1) Madrid",
				"(GMT+1) Amsterdam",
			],
		},
		{
			label: "Asia/Pacific",
			items: [
				"(GMT+9) Tokyo",
				"(GMT+8) Shanghai",
				"(GMT+8) Singapore",
				"(GMT+4) Dubai",
				"(GMT+11) Sydney",
				"(GMT+9) Seoul",
			],
		},
	];
</script>

<Combobox.Root>
	<Combobox.Input aria-label="Timezone" placeholder="Select a timezone">
		<InputGroupAddon><GlobeIcon /></InputGroupAddon>
	</Combobox.Input>
	<Combobox.Content alignOffset={-28} class="w-60">
		<Combobox.Empty>No timezones found.</Combobox.Empty>
		<Combobox.List>
			{#each timezones as group (group.label)}
				<Combobox.Group>
					<Combobox.Label>{group.label}</Combobox.Label>
					{#each group.items as item (item)}
						<Combobox.Item value={item}>{item}</Combobox.Item>
					{/each}
				</Combobox.Group>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
