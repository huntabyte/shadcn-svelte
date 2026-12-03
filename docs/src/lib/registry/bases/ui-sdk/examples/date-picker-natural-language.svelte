<script lang="ts">
	import { parseDate } from "chrono-node";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";

	let text = $state("");
	let date = $state<string | null>(null);

	function resolveDate() {
		const parsed = parseDate(text);
		if (!parsed) {
			date = null;
			return;
		}
		const year = parsed.getFullYear();
		const month = String(parsed.getMonth() + 1).padStart(2, "0");
		const day = String(parsed.getDate()).padStart(2, "0");
		date = `${year}-${month}-${day}`;
	}
</script>

<div class="grid w-fit gap-2">
	<Label for="sdk-natural-date">Date</Label>
	<Input id="sdk-natural-date" placeholder="Next Friday" bind:value={text} onchange={resolveDate} />
	<Calendar
		value={date}
		onValueChange={(next) => {
			if (typeof next === "string") {
				date = next;
				text = next;
			}
		}}
	/>
	<p aria-live="polite" class="text-sm text-muted-foreground">
		{date ? `Selected date: ${date}` : "Enter a date or choose one from the calendar."}
	</p>
</div>
