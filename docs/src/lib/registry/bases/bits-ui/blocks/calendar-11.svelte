<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import RangeCalendar from "$lib/registry/bases/bits-ui/ui/range-calendar/range-calendar.svelte";
	import type { DateRange } from "bits-ui";

	let value = $state<DateRange>({
		start: new CalendarDate(2025, 6, 17),
		end: new CalendarDate(2025, 6, 20),
	});
</script>

<div class="flex min-w-0 flex-col gap-2">
	<RangeCalendar
		bind:value
		numberOfMonths={2}
		minValue={new CalendarDate(2025, 6, 1)}
		maxValue={new CalendarDate(2025, 7, 31)}
		class="rounded-lg border shadow-sm"
	/>
	<div class="text-center text-xs text-muted-foreground">We are open in June and July only.</div>
</div>
