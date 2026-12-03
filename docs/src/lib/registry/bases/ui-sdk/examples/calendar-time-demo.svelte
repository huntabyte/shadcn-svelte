<script lang="ts">
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	const timeId = $props.id();
</script>

<div class="grid w-fit gap-3">
	<Calendar aria-label="Appointment date" class="rounded-lg border" />
	<Label for={timeId}>Time</Label>
	<Input id={timeId} type="time" defaultValue="10:30" />
</div>
