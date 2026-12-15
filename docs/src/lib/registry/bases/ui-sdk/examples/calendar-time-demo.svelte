<script lang="ts">
	import Clock2Icon from "@lucide/svelte/icons/clock-2";
	import { getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const date = today(getLocalTimeZone()).set({ day: 12 }).toString();
	const id = $props.id();
	const times = [
		{ id: id + "-from", label: "Start Time", value: "10:30:00" },
		{ id: id + "-to", label: "End Time", value: "12:30:00" },
	];
</script>

<Card.Root size="sm" class="mx-auto w-fit">
	<Card.Content>
		<Calendar defaultValue={date} aria-label="Appointment date" class="p-0" />
	</Card.Content>
	<Card.Footer class="border-t bg-card">
		<Field.Group>
			{#each times as time (time.id)}
				<Field.Field>
					<Field.Label for={time.id}>{time.label}</Field.Label>
					<InputGroup.Root>
						<InputGroup.Input
							id={time.id}
							type="time"
							step="1"
							defaultValue={time.value}
							class="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
						/>
						<InputGroup.Addon>
							<Clock2Icon class="text-muted-foreground" />
						</InputGroup.Addon>
					</InputGroup.Root>
				</Field.Field>
			{/each}
		</Field.Group>
	</Card.Footer>
</Card.Root>
