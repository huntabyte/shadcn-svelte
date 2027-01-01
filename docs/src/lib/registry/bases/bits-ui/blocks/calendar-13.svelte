<script lang="ts">
	import { CalendarDate } from "@internationalized/date";
	import * as Select from "$lib/registry/bases/bits-ui/ui/select/index.js";
	import Calendar from "$lib/registry/bases/bits-ui/ui/calendar/calendar.svelte";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";
	import type { ComponentProps } from "svelte";

	let value = $state<CalendarDate>(new CalendarDate(2025, 6, 12));
	let dropdown = $state<ComponentProps<typeof Calendar>["captionLayout"]>("dropdown");

	const dropdownOptions = [
		{
			label: "Month and Year",
			value: "dropdown",
		},
		{
			label: "Month Only",
			value: "dropdown-months",
		},
		{
			label: "Year Only",
			value: "dropdown-years",
		},
	];

	const selectedDropdown = $derived(
		dropdownOptions.find((option) => option.value === dropdown)?.label ?? "Dropdown"
	);

	const id = $props.id();
</script>

<div class="flex flex-col gap-4">
	<Calendar type="single" bind:value class="rounded-lg border shadow-sm" captionLayout={dropdown} />
	<div class="flex flex-col gap-3">
		<Label for="{id}-dropdown" class="px-1">Dropdown</Label>
		<Select.Root type="single" bind:value={dropdown}>
			<Select.Trigger id="{id}-dropdown" size="sm" class="w-full bg-background">
				{selectedDropdown}
			</Select.Trigger>
			<Select.Content align="center">
				<Select.Group>
					{#each dropdownOptions as option (option.value)}
						<Select.Item value={option.value}>{option.label}</Select.Item>
					{/each}
				</Select.Group>
			</Select.Content>
		</Select.Root>
	</div>
</div>
