<script lang="ts">
	import CalendarPlusIcon from "@lucide/svelte/icons/calendar-plus";
	import { getLocalTimeZone, type DateValue } from "@internationalized/date";
	import * as Drawer from "$lib/registry/bases/bits-ui/ui/drawer/index.js";
	import Calendar from "$lib/registry/bases/bits-ui/ui/calendar/calendar.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";

	let open = $state(false);
	let value = $state<DateValue | undefined>();
	const id = $props.id();

	const triggerLabel = $derived.by(() => {
		if (value) return value.toDate(getLocalTimeZone()).toLocaleDateString();
		return "Select date";
	});
</script>

<div class="flex flex-col gap-3">
	<Label for="{id}-date" class="px-1">Date of birth</Label>
	<Drawer.Root bind:open>
		<Drawer.Trigger id="{id}-date">
			{#snippet child({ props })}
				<Button {...props} variant="outline" class="w-48 justify-between font-normal">
					{triggerLabel}
					<CalendarPlusIcon />
				</Button>
			{/snippet}
		</Drawer.Trigger>
		<Drawer.Content class="w-auto overflow-hidden p-0">
			<Drawer.Header class="sr-only">
				<Drawer.Title>Select date</Drawer.Title>
				<Drawer.Description>Set your date of birth</Drawer.Description>
			</Drawer.Header>
			<Calendar
				type="single"
				bind:value
				captionLayout="dropdown"
				onValueChange={(v) => {
					if (v) {
						open = false;
					}
				}}
				class="mx-auto [--cell-size:clamp(0px,calc(100vw/7.5),52px)]"
			/>
		</Drawer.Content>
	</Drawer.Root>
	<div class="px-1 text-sm text-muted-foreground">This example works best on mobile.</div>
</div>
