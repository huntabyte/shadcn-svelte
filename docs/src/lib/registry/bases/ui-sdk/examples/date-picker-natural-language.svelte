<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
	import { parseDate } from "chrono-node";
	import { onMount } from "svelte";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const id = $props.id();
	const formatter = new Intl.DateTimeFormat("en-US", {
		day: "2-digit",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});
	let open = $state(false);
	let value = $state<string | null>(null);
	let input = $state("In 2 days");

	function resolveDate(text: string) {
		const date = parseDate(text);
		if (!date) return;

		const year = String(date.getFullYear()).padStart(4, "0");
		const month = String(date.getMonth() + 1).padStart(2, "0");
		const day = String(date.getDate()).padStart(2, "0");
		value = `${year}-${month}-${day}`;
	}

	onMount(() => resolveDate(input));
</script>

<Field.Field class="mx-auto max-w-xs">
	<Field.Label for={id}>Schedule Date</Field.Label>
	<InputGroup.Root>
		<InputGroup.Input
			{id}
			value={input}
			placeholder="Tomorrow or next week"
			oninput={(event) => {
				input = event.currentTarget.value;
				resolveDate(input);
			}}
			onkeydown={(event) => {
				if (event.key === "ArrowDown") {
					event.preventDefault();
					open = true;
				}
			}}
		/>
		<InputGroup.Addon align="inline-end">
			<Popover.Root bind:open>
				<Popover.Trigger>
					{#snippet render({ props })}
						<InputGroup.Button {...props} variant="ghost" size="icon-xs" aria-label="Select date">
							<CalendarIcon />
						</InputGroup.Button>
					{/snippet}
				</Popover.Trigger>
				<Popover.Content
					aria-label="Choose a date"
					align="end"
					sideOffset={8}
					class="w-auto overflow-hidden p-0"
				>
					<Calendar
						{value}
						defaultMonth={value?.slice(0, 7)}
						captionLayout="dropdown"
						onValueChange={(next) => {
							if (typeof next === "string") {
								value = next;
								input = formatter.format(new Date(next));
								open = false;
							}
						}}
					/>
				</Popover.Content>
			</Popover.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<p class="px-1 text-sm text-muted-foreground" aria-live="polite">
		{#if value}
			Your post will be published on <span class="font-medium"
				>{formatter.format(new Date(value))}</span
			>.
		{:else}
			Enter a date or choose one from the calendar.
		{/if}
	</p>
</Field.Field>
