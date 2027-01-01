<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const id = $props.id();
	let value = $state<string | null>(null);
	const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
</script>

<Field.Field class="mx-auto w-44">
	<Field.Label for={id}>Date</Field.Label>
	<Popover.Root>
		<Popover.Trigger>
			{#snippet render({ props })}
				<Button {...props} {id} variant="outline" class="justify-start font-normal">
					{value ? formatter.format(new Date(value)) : "Pick a date"}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content aria-label="Choose a date" align="start" class="w-auto p-0">
			<Calendar mode="single" bind:value defaultMonth={value?.slice(0, 7)} />
		</Popover.Content>
	</Popover.Root>
</Field.Field>
