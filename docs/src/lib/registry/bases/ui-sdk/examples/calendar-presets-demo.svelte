<script lang="ts">
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	let value = $state<string | null>("2026-12-03");
	let month = $state("2026-12");
</script>

<div class="grid gap-3">
	<Calendar bind:value bind:month aria-label="Appointment date" class="rounded-lg border" />
	<div class="flex flex-wrap gap-2">
		<Button
			size="sm"
			variant="outline"
			onclick={() => {
				value = "2026-12-03";
				month = "2026-12";
			}}>December 3</Button
		>
		<Button
			size="sm"
			variant="outline"
			onclick={() => {
				value = "2027-01-12";
				month = "2027-01";
			}}>January 12</Button
		>
	</div>
</div>
