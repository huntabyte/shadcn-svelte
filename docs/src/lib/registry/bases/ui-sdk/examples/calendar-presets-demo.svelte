<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const currentDate = today(getLocalTimeZone());
	const presets = [
		{ label: "Today", days: 0 },
		{ label: "Tomorrow", days: 1 },
		{ label: "In 3 days", days: 3 },
		{ label: "In a week", days: 7 },
		{ label: "In 2 weeks", days: 14 },
	];

	let value = $state<string | null>(currentDate.set({ month: 2, day: 12 }).toString());
	let month = $state(currentDate.toString().slice(0, 7));

	function selectPreset(days: number) {
		const date = today(getLocalTimeZone()).add({ days });
		value = date.toString();
		month = value.slice(0, 7);
	}
</script>

<Card.Root size="sm" class="mx-auto w-fit max-w-[300px]">
	<Card.Content>
		<Calendar
			bind:value
			bind:month
			fixedWeeks
			aria-label="Appointment date"
			class="p-0 [--cell-size:--spacing(9.5)]"
		/>
	</Card.Content>
	<Card.Footer class="flex flex-wrap gap-2 border-t">
		{#each presets as preset (preset.days)}
			<Button variant="outline" size="sm" class="flex-1" onclick={() => selectPreset(preset.days)}>
				{preset.label}
			</Button>
		{/each}
	</Card.Footer>
</Card.Root>
