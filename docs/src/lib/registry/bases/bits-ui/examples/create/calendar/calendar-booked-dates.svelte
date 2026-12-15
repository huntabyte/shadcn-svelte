<script lang="ts">
	import { CalendarDate, getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import { Calendar } from "$lib/registry/bases/bits-ui/ui/calendar/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const currentDate = today(getLocalTimeZone());
	const bookedDates = Array.from(
		{ length: 15 },
		(_, i) => new CalendarDate(currentDate.year, currentDate.month, 12 + i)
	);
</script>

<Example title="Booked Dates">
	<Card.Root class="mx-auto w-fit p-0">
		<Card.Content class="p-0">
			<Calendar
				type="single"
				isDateUnavailable={(d) => bookedDates.some((bd) => bd.compare(d) === 0)}
			/>
		</Card.Content>
	</Card.Root>
</Example>
