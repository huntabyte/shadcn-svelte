<script lang="ts">
	import {
		Calendar as CalendarPrimitive,
		CalendarNext,
		CalendarPrevious,
	} from "@ui-sdk/svelte/calendar";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		buttonVariants,
		type ButtonVariant,
	} from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import CalendarMonth from "./calendar-month.svelte";
	import type CalendarDay from "./calendar-day.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		months = 1,
		showOutsideDays = true,
		captionLayout = "label",
		buttonVariant = "ghost",
		weekdayFormat,
		dayContent,
		value = $bindable(),
		month = $bindable(),
		children: content,
		...props
	}: ComponentProps<typeof CalendarPrimitive> & {
		captionLayout?: "label" | "dropdown";
		buttonVariant?: ButtonVariant;
		dayContent?: ComponentProps<typeof CalendarDay>["children"];
	} = $props();
</script>

<CalendarPrimitive
	bind:month
	bind:value
	{months}
	{showOutsideDays}
	{weekdayFormat}
	data-slot="calendar"
	class={cn(
		"cn-calendar group/calendar w-fit bg-background in-data-[slot=card-content]:bg-transparent in-data-[slot=popover-content]:bg-transparent",
		className
	)}
	{...props}
>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<div class="relative flex flex-col gap-4 md:flex-row">
				<div class="absolute inset-x-0 top-0 flex w-full items-center justify-between gap-1">
					<CalendarPrevious
						class={cn(
							buttonVariants({ variant: buttonVariant }),
							"z-10 size-(--cell-size) p-0 select-none data-disabled:opacity-50"
						)}
					>
						<IconPlaceholder
							lucide="ChevronLeftIcon"
							tabler="IconChevronLeft"
							hugeicons="ArrowLeftIcon"
							phosphor="CaretLeftIcon"
							remixicon="RiArrowLeftSLine"
							class="size-4 cn-rtl-flip"
						/>
					</CalendarPrevious>
					<CalendarNext
						class={cn(
							buttonVariants({ variant: buttonVariant }),
							"z-10 size-(--cell-size) p-0 select-none data-disabled:opacity-50"
						)}
					>
						<IconPlaceholder
							lucide="ChevronRightIcon"
							tabler="IconChevronRight"
							hugeicons="ArrowRightIcon"
							phosphor="CaretRightIcon"
							remixicon="RiArrowRightSLine"
							class="size-4 cn-rtl-flip"
						/>
					</CalendarNext>
				</div>
				{#each Array(months) as _, offset (offset)}
					<CalendarMonth
						{offset}
						{months}
						{captionLayout}
						{dayContent}
						shortWeekdays={weekdayFormat === undefined}
					/>
				{/each}
			</div>
		{/if}
	{/snippet}
</CalendarPrimitive>
