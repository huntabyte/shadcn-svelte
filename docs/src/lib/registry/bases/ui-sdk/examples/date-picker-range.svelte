<script lang="ts">
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { RangeCalendar } from "$lib/registry/bases/ui-sdk/ui/range-calendar/index.js";

	let open = $state(false);
	let value = $state<string[] | null>(null);
	const formatter = new Intl.DateTimeFormat("en-US", {
		month: "short",
		day: "numeric",
		timeZone: "UTC",
	});
</script>

<Popover.Root bind:open>
	<Popover.Trigger>
		{#snippet render({ props })}
			<Button {...props} variant="outline">
				{value?.length === 2
					? formatter.formatRange(new Date(value[0]!), new Date(value[1]!))
					: "Choose a date range"}
			</Button>
		{/snippet}
	</Popover.Trigger>
	<Popover.Content aria-label="Choose a date range" align="start" class="w-auto p-0">
		<RangeCalendar
			{value}
			onValueChange={(next) => {
				if (Array.isArray(next) && next.length === 2) {
					value = next;
					open = false;
				}
			}}
		/>
	</Popover.Content>
</Popover.Root>
