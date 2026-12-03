<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	let open = $state(false);
	let value = $state<string | null>(null);
	const formatter = new Intl.DateTimeFormat("ar-EG-u-ca-gregory", {
		dateStyle: "medium",
		timeZone: "UTC",
	});
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet render({ props })}
				<Button {...props} variant="outline" class="w-56 justify-start">
					<CalendarIcon />
					{value ? formatter.format(new Date(value)) : "اختر تاريخًا"}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content align="start" class="w-auto p-0">
			<Calendar
				locale="ar-EG-u-ca-gregory"
				aria-label="اختر تاريخًا"
				{value}
				onValueChange={(next) => {
					if (typeof next === "string") {
						value = next;
						open = false;
					}
				}}
			/>
		</Popover.Content>
	</Popover.Root>
</div>
