<script lang="ts">
	import CalendarIcon from "@lucide/svelte/icons/calendar";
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
	let value = $state("2025-06-01");
	let month = $state("2025-06");
	let input = $state("June 01, 2025");

	function updateInput(event: Event & { currentTarget: HTMLInputElement }) {
		input = event.currentTarget.value;
		const date = new Date(input);
		if (Number.isNaN(date.valueOf())) return;

		const isIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(input);
		if (isIsoDate) {
			value = date.toISOString().slice(0, 10);
		} else {
			const year = String(date.getFullYear()).padStart(4, "0");
			const monthNumber = String(date.getMonth() + 1).padStart(2, "0");
			const day = String(date.getDate()).padStart(2, "0");
			value = `${year}-${monthNumber}-${day}`;
		}
		month = value.slice(0, 7);
	}
</script>

<Field.Field class="mx-auto w-48">
	<Field.Label for={id}>Subscription Date</Field.Label>
	<InputGroup.Root>
		<InputGroup.Input
			{id}
			value={input}
			placeholder="June 01, 2025"
			oninput={updateInput}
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
					aria-label="Choose a subscription date"
					align="end"
					alignOffset={-8}
					sideOffset={10}
					class="w-auto overflow-hidden p-0"
				>
					<Calendar
						{value}
						bind:month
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
</Field.Field>
