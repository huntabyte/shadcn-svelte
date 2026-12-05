<script lang="ts">
	import { DateFormatter, type DateValue, getLocalTimeZone } from "@internationalized/date";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/bits-ui/ui/calendar/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	const df = new DateFormatter("en-US", {
		dateStyle: "long",
	});

	let date = $state<DateValue | undefined>();
</script>

<Example title="Date Picker Simple">
	<Field.Field class="mx-auto w-72">
		<Field.Label for="date-picker-simple">Date</Field.Label>
		<Popover.Root>
			<Popover.Trigger>
				{#snippet child({ props })}
					<Button
						{...props}
						variant="outline"
						id="date-picker-simple"
						class="justify-start px-2.5 font-normal"
					>
						<IconPlaceholder
							lucide="CalendarIcon"
							tabler="IconCalendar"
							hugeicons="CalendarIcon"
							phosphor="CalendarBlankIcon"
							remixicon="RiCalendarLine"
							data-icon="inline-start"
						/>
						{date ? df.format(date.toDate(getLocalTimeZone())) : "Pick a date"}
					</Button>
				{/snippet}
			</Popover.Trigger>
			<Popover.Content class="w-auto p-0" align="start">
				<Calendar type="single" bind:value={date} />
			</Popover.Content>
		</Popover.Root>
	</Field.Field>
</Example>
