<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const january = today(getLocalTimeZone()).set({ month: 1 });
	const selectedDate = january.set({ day: 6 }).toString();
	const unavailable = {
		from: january.set({ day: 12 }).toString(),
		to: january.set({ day: 26 }).toString(),
	};
</script>

<Card.Root class="mx-auto w-fit p-0">
	<Card.Content class="p-0">
		<Calendar defaultValue={selectedDate} {unavailable} aria-label="Book a table" />
	</Card.Content>
</Card.Root>
