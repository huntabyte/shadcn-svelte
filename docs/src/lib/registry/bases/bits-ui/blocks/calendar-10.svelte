<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import Calendar from "$lib/registry/bases/bits-ui/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	let value = $state<CalendarDate | undefined>(new CalendarDate(2025, 6, 12));
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Appointment</Card.Title>
		<Card.Description>Find a date.</Card.Description>
		<Card.Action>
			<Button size="sm" variant="outline" onclick={() => (value = today(getLocalTimeZone()))}>
				Today
			</Button>
		</Card.Action>
	</Card.Header>
	<Card.Content>
		<Calendar type="single" bind:value class="bg-transparent p-0" />
	</Card.Content>
</Card.Root>
