<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import { getLocalTimeZone, today, type CalendarDate } from "@internationalized/date";
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import Calendar from "$lib/registry/bases/bits-ui/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";

	const id = $props.id();

	let open = $state(false);
	let value = $state<CalendarDate | undefined>();
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">Date of birth</Label>
	<Popover.Root bind:open>
		<Popover.Trigger id="{id}-date">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="w-48 justify-between font-normal">
					{value ? value.toDate(getLocalTimeZone()).toLocaleDateString() : "Select date"}
					<ChevronDownIcon />
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content class="w-auto overflow-hidden p-0" align="start">
			<Calendar
				type="single"
				bind:value
				captionLayout="dropdown"
				onValueChange={() => {
					open = false;
				}}
				maxValue={today(getLocalTimeZone())}
			/>
		</Popover.Content>
	</Popover.Root>
</div>
