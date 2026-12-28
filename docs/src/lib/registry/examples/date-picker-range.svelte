<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import { CalendarDate, DateFormatter, getLocalTimeZone, today } from "@internationalized/date";
	import * as Field from "$lib/registry/ui/field/index.js";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { RangeCalendar } from "$lib/registry/ui/range-calendar/index.js";
	import type { DateRange } from "bits-ui";

	const df = new DateFormatter("en-US", {
		dateStyle: "medium",
	});

	const year = today(getLocalTimeZone()).year;

	let value = $state<DateRange | undefined>({
		start: new CalendarDate(year, 1, 20),
		end: new CalendarDate(year, 1, 20).add({ days: 20 }),
	});
	let calendarRef = $state<HTMLElement | null>(null);

	function focusDay(e: Event) {
		e.preventDefault();
		calendarRef?.querySelector<HTMLElement>("[data-bits-day][data-focused]")?.focus();
	}
</script>

<Field.Field class="mx-auto w-60">
	<Field.Label for="date-picker-range">Date Picker Range</Field.Label>
	<Popover.Root>
		<Popover.Trigger id="date-picker-range">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="justify-start px-2.5 font-normal">
					<CalendarIcon data-icon="inline-start" />
					{#if value?.start}
						{#if value.end}
							{df.format(value.start.toDate(getLocalTimeZone()))} - {df.format(
								value.end.toDate(getLocalTimeZone())
							)}
						{:else}
							{df.format(value.start.toDate(getLocalTimeZone()))}
						{/if}
					{:else}
						<span>Pick a date</span>
					{/if}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto p-0" align="start" onOpenAutoFocus={focusDay}>
			<RangeCalendar bind:value bind:ref={calendarRef} numberOfMonths={2} />
		</Popover.Content>
	</Popover.Root>
</Field.Field>
