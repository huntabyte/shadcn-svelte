<script lang="ts">
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	let value = $state<string | null>(null);
	let open = $state(false);

	const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" });
</script>

<Popover.Root bind:open>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })}>
		{value ? formatter.format(new Date(`${value}T00:00:00Z`)) : "Pick a date"}
	</Popover.Trigger>
	<Popover.Content class="w-auto p-0">
		<Calendar
			aria-label="Choose a date"
			bind:value
			onValueChange={(next) => {
				open = !next;
			}}
		/>
	</Popover.Content>
</Popover.Root>
