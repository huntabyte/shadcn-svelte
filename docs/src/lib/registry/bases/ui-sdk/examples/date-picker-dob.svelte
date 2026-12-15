<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";

	const id = $props.id();
	const formatter = new Intl.DateTimeFormat("en-US", { dateStyle: "short", timeZone: "UTC" });
	let open = $state(false);
	let value = $state<string | null>(null);
</script>

<Field.Field class="mx-auto w-44">
	<Field.Label for={id}>Date of birth</Field.Label>
	<Popover.Root bind:open>
		<Popover.Trigger>
			{#snippet render({ props })}
				<Button {...props} {id} variant="outline" class="justify-start font-normal">
					{value ? formatter.format(new Date(value)) : "Select date"}
				</Button>
			{/snippet}
		</Popover.Trigger>
		<Popover.Content
			aria-label="Choose a date of birth"
			align="start"
			class="w-auto overflow-hidden p-0"
		>
			<Calendar
				{value}
				defaultMonth={value?.slice(0, 7) ?? "2000-01"}
				captionLayout="dropdown"
				min="1920-01-01"
				onValueChange={(next) => {
					if (typeof next === "string") {
						value = next;
						open = false;
					}
				}}
			/>
		</Popover.Content>
	</Popover.Root>
</Field.Field>
