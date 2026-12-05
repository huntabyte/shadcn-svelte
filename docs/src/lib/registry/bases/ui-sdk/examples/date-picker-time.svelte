<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";

	const id = $props.id();
	const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "long", timeZone: "UTC" });
	let open = $state(false);
	let value = $state<string | null>(null);
</script>

<Field.Group class="mx-auto max-w-xs flex-row">
	<Field.Field>
		<Field.Label for="{id}-date">Date</Field.Label>
		<Popover.Root bind:open>
			<Popover.Trigger>
				{#snippet render({ props })}
					<Button
						{...props}
						id="{id}-date"
						variant="outline"
						class="w-32 justify-between font-normal"
					>
						{value ? formatter.format(new Date(value)) : "Select date"}
						<ChevronDownIcon data-icon="inline-end" />
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content aria-label="Choose a date" align="start" class="w-auto overflow-hidden p-0">
				<Calendar
					{value}
					defaultMonth={value?.slice(0, 7)}
					captionLayout="dropdown"
					onValueChange={(next) => {
						if (typeof next === "string") {
							value = next;
							open = false;
						}
					}}
				/>
			</Popover.Content>
		</Popover.Root>
	</Field.Field>
	<Field.Field class="w-32">
		<Field.Label for="{id}-time">Time</Field.Label>
		<Input
			id="{id}-time"
			type="time"
			step="1"
			value="10:30:00"
			class="appearance-none bg-background [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
		/>
	</Field.Field>
</Field.Group>
