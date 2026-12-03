<script lang="ts">
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div class="grid w-full max-w-sm grid-cols-2 gap-3">
	<div class="grid gap-2">
		<Label for="sdk-appointment-date">Date</Label>
		<Input id="sdk-appointment-date" type="date" />
	</div>
	<div class="grid gap-2">
		<Label for="sdk-appointment-time">Time</Label>
		<Input id="sdk-appointment-time" type="time" />
	</div>
</div>
