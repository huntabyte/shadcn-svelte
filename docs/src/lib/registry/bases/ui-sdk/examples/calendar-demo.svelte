<script lang="ts">
	import { getLocalTimeZone, today } from "@internationalized/date";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const selectedDate = today(getLocalTimeZone()).toString();
</script>

<Calendar
	defaultValue={selectedDate}
	captionLayout="dropdown"
	aria-label="Choose a date"
	class="rounded-lg border"
/>
