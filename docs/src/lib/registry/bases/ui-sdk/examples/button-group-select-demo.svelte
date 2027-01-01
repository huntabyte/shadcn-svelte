<script lang="ts">
	import ArrowRight from "@lucide/svelte/icons/arrow-right";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";

	const CURRENCIES = [
		{
			value: "$",
			label: "US Dollar",
		},
		{
			value: "€",
			label: "Euro",
		},
		{
			value: "£",
			label: "British Pound",
		},
	];

	let currency = $state("$");
</script>

<ButtonGroup.Root>
	<ButtonGroup.Root>
		<Select.Root
			items={CURRENCIES}
			value={currency}
			onValueChange={(value) => {
				if (typeof value === "string") currency = value;
			}}
		>
			<Select.Trigger aria-label="Currency" class="font-mono">
				{currency}
			</Select.Trigger>
			<Select.Content align="start">
				<Select.Group>
					{#each CURRENCIES as currencyOption (currencyOption.value)}
						<Select.Item value={currencyOption.value}>
							{currencyOption.value}
							<span class="text-muted-foreground">{currencyOption.label}</span>
						</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
		<Input placeholder="10.00" pattern="[0-9]*" />
	</ButtonGroup.Root>
	<ButtonGroup.Root>
		<Button aria-label="Send" size="icon" variant="outline">
			<ArrowRight />
		</Button>
	</ButtonGroup.Root>
</ButtonGroup.Root>
