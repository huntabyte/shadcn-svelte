<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import { RangeCalendar } from "$lib/registry/bases/ui-sdk/ui/range-calendar/index.js";

	const start = today(getLocalTimeZone()).set({ month: 1, day: 12 });
	const end = start.add({ days: 30 });
</script>

<RangeCalendar
	defaultValue={[start.toString(), end.toString()]}
	months={2}
	aria-label="Travel dates"
	class="rounded-lg border"
/>
