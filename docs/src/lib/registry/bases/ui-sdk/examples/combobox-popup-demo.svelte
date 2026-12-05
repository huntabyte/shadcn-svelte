<script lang="ts">
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	const countries = [
		{ label: "Argentina" },
		{ label: "Australia" },
		{ label: "Brazil" },
		{ label: "Canada" },
		{ label: "China" },
		{ label: "Colombia" },
		{ label: "Egypt" },
		{ label: "France" },
		{ label: "Germany" },
		{ label: "Italy" },
		{ label: "Japan" },
		{ label: "Kenya" },
		{ label: "Mexico" },
		{ label: "New Zealand" },
		{ label: "Nigeria" },
		{ label: "South Africa" },
		{ label: "South Korea" },
		{ label: "United Kingdom" },
		{ label: "United States" },
	];
</script>

<Combobox.Root>
	<Combobox.Trigger>
		{#snippet render({ props, state, children })}
			<Button {...props} variant="outline" class="w-64 justify-between font-normal">
				{@render children?.(state)}
			</Button>
		{/snippet}
		<Combobox.Value>
			{#snippet children({ label })}
				{label || "Select country"}
			{/snippet}
		</Combobox.Value>
	</Combobox.Trigger>
	<Combobox.Content>
		<Combobox.Input aria-label="Search countries" showTrigger={false} placeholder="Search" />
		<Combobox.Empty>No items found.</Combobox.Empty>
		<Combobox.List>
			<Combobox.Item value="" label="Select country">Select country</Combobox.Item>
			{#each countries as { label } (label)}
				<Combobox.Item value={label}>{label}</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
