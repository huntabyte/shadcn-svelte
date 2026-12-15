<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const start = today(getLocalTimeZone()).set({ month: 12, day: 8 });
	const end = start.add({ days: 10 });
</script>

<Card.Root class="mx-auto w-fit max-w-full p-0">
	<Card.Content class="p-0">
		<Calendar
			mode="range"
			defaultValue={[start.toString(), end.toString()]}
			captionLayout="dropdown"
			aria-label="Choose dates and compare rates"
			class="[--cell-size:--spacing(8)] sm:[--cell-size:--spacing(10)] md:[--cell-size:--spacing(12)]"
		>
			{#snippet dayContent(day)}
				{day.label}
				{#if !day.outside}
					{@const weekday = new Date(day.date).getUTCDay()}
					<span>{weekday === 0 || weekday === 6 ? "$120" : "$100"}</span>
				{/if}
			{/snippet}
		</Calendar>
	</Card.Content>
</Card.Root>
