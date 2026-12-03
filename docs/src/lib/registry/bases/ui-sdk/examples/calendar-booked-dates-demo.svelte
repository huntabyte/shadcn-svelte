<script lang="ts">
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
</script>

<Calendar
	defaultMonth="2026-12"
	unavailable={{ from: "2026-12-12", to: "2026-12-16" }}
	aria-label="Book a table"
	class="rounded-lg border"
/>
