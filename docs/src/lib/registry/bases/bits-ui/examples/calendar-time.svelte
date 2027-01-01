<script lang="ts">
	import Clock2Icon from "@lucide/svelte/icons/clock-2";
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import { Calendar } from "$lib/registry/bases/bits-ui/ui/calendar/index.js";

	const now = today(getLocalTimeZone());

	let value = $state<CalendarDate | undefined>(new CalendarDate(now.year, now.month, 12));
</script>

<Card.Root size="sm" class="mx-auto w-fit">
	<Card.Content>
		<Calendar type="single" bind:value class="p-0" />
	</Card.Content>
	<Card.Footer class="border-t bg-card">
		<Field.Group>
			<Field.Field>
				<Field.Label for="time-from">Start Time</Field.Label>
				<InputGroup.Root>
					<InputGroup.Input
						id="time-from"
						type="time"
						step="1"
						value="10:30:00"
						class="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
					/>
					<InputGroup.Addon>
						<Clock2Icon class="text-muted-foreground" />
					</InputGroup.Addon>
				</InputGroup.Root>
			</Field.Field>
			<Field.Field>
				<Field.Label for="time-to">End Time</Field.Label>
				<InputGroup.Root>
					<InputGroup.Input
						id="time-to"
						type="time"
						step="1"
						value="12:30:00"
						class="appearance-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-calendar-picker-indicator]:appearance-none"
					/>
					<InputGroup.Addon>
						<Clock2Icon class="text-muted-foreground" />
					</InputGroup.Addon>
				</InputGroup.Root>
			</Field.Field>
		</Field.Group>
	</Card.Footer>
</Card.Root>
