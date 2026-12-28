<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { DateFormatter, type DateValue, getLocalTimeZone } from "@internationalized/date";
	import * as Popover from "$lib/registry/ui/popover/index.js";
	import { Button } from "$lib/registry/ui/button/index.js";
	import { Calendar } from "$lib/registry/ui/calendar/index.js";

	const df = new DateFormatter("en-US", {
		dateStyle: "long",
	});

	let value = $state<DateValue | undefined>();
	let calendarRef = $state<HTMLElement | null>(null);

	function focusDay(e: Event) {
		e.preventDefault();
		calendarRef?.querySelector<HTMLElement>("[data-bits-day][data-focused]")?.focus();
	}
</script>

<Popover.Root>
	<Popover.Trigger>
		{#snippet child({ props })}
			<Button
				{...props}
				variant="outline"
				data-empty={!value}
				class="w-[212px] justify-between text-start font-normal data-[empty=true]:text-muted-foreground"
			>
				{value ? df.format(value.toDate(getLocalTimeZone())) : "Pick a date"}
				<ChevronDownIcon data-icon="inline-end" />
			</Button>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content class="w-auto p-0" align="start" onOpenAutoFocus={focusDay}>
		<Calendar type="single" bind:value bind:ref={calendarRef} />
	</Popover.Content>
</Popover.Root>
