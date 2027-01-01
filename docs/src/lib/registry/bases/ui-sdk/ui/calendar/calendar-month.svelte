<script lang="ts">
	import {
		CalendarGrid,
		CalendarHeading,
		CalendarWeekday,
		CalendarWeekdays,
		CalendarWeeks,
	} from "@ui-sdk/svelte/calendar";
	import { cn } from "$lib/utils.js";
	import CalendarDay from "./calendar-day.svelte";
	import CalendarDropdown from "./calendar-dropdown.svelte";
	import type { ComponentProps } from "svelte";

	let {
		offset,
		months,
		captionLayout,
		shortWeekdays,
		dayContent,
	}: {
		offset: number;
		months: number;
		captionLayout: "label" | "dropdown";
		shortWeekdays: boolean;
		dayContent?: ComponentProps<typeof CalendarDay>["children"];
	} = $props();
</script>

<CalendarGrid {offset} class="w-full border-collapse">
	{#snippet children(grid)}
		<caption class="mb-4">
			<div class="flex h-(--cell-size) w-full items-center justify-center px-(--cell-size)">
				{#if captionLayout === "dropdown" && offset === 0}
					<span
						class="flex h-(--cell-size) w-full items-center justify-center gap-1.5 text-sm font-medium"
					>
						<CalendarDropdown kind="month" />
						<CalendarDropdown kind="year" />
					</span>
				{:else if offset === 0}
					<CalendarHeading
						class={cn(
							"cn-calendar-caption text-sm font-medium select-none",
							months > 1 && "sr-only"
						)}
					/>
				{/if}
				{#if months > 1 && captionLayout === "label"}
					<span aria-hidden="true" class="cn-calendar-caption text-sm font-medium select-none">
						{grid.label}
					</span>
				{/if}
			</div>
		</caption>
		<CalendarWeekdays class="[&>tr]:flex">
			{#snippet children(index)}
				<CalendarWeekday
					{index}
					class="flex-1 rounded-(--cell-radius) text-[0.8rem] font-normal text-muted-foreground select-none"
				>
					{#snippet children(state)}
						{shortWeekdays ? state.label.slice(0, 2) : state.label}
					{/snippet}
				</CalendarWeekday>
			{/snippet}
		</CalendarWeekdays>
		<CalendarWeeks class="[&>tr]:mt-2 [&>tr]:flex [&>tr]:w-full [&>tr>td]:flex-1">
			{#snippet children(cell)}
				<CalendarDay value={cell.date} children={dayContent} />
			{/snippet}
		</CalendarWeeks>
	{/snippet}
</CalendarGrid>
