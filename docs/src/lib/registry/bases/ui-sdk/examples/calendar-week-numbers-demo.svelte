<script lang="ts">
	import {
		CalendarGrid,
		CalendarHeading,
		CalendarNext,
		CalendarPrevious,
		CalendarWeekday,
	} from "@ui-sdk/svelte/calendar";
	import { Calendar, CalendarDay } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	function isoWeek(isoDate: string) {
		const dayMs = 86_400_000;
		const thursday = Date.parse(`${isoDate}T00:00:00Z`) + 3 * dayMs;
		const yearStart = Date.UTC(new Date(thursday).getUTCFullYear(), 0, 1);
		return Math.ceil(((thursday - yearStart) / dayMs + 1) / 7);
	}
</script>

<Calendar
	weekStartsOn={1}
	defaultMonth="2026-12"
	aria-label="Calendar with ISO week numbers"
	class="rounded-lg border"
>
	<CalendarGrid>
		{#snippet children(grid)}
			<caption class="mb-2">
				<div class="flex items-center justify-between gap-2">
					<CalendarPrevious class="px-2">Previous</CalendarPrevious>
					<CalendarHeading />
					<CalendarNext class="px-2">Next</CalendarNext>
				</div>
			</caption>
			<thead>
				<tr>
					<th scope="col" class="px-2 text-xs font-normal text-muted-foreground">Week</th>
					{#each grid.weekdays as weekday, index (weekday)}
						<CalendarWeekday {index} class="text-xs font-normal text-muted-foreground" />
					{/each}
				</tr>
			</thead>
			<tbody>
				{#each grid.weeks as week (week[0].date)}
					<tr>
						<th scope="row" class="px-2 text-xs font-normal text-muted-foreground"
							>{isoWeek(week[0].date)}</th
						>
						{#each week as day (day.date)}
							{#if day.hidden}
								<td></td>
							{:else}
								<CalendarDay value={day.date} />
							{/if}
						{/each}
					</tr>
				{/each}
			</tbody>
		{/snippet}
	</CalendarGrid>
</Calendar>
