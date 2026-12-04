<script lang="ts">
	import { toast } from "svelte-sonner";
	import { MediaQuery } from "svelte/reactivity";
	import * as Drawer from "$lib/registry/bases/ui-sdk/ui/drawer/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
	import { Badge } from "$lib/registry/bases/ui-sdk/ui/badge/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	const id = $props.id();
	const isDesktop = new MediaQuery("(min-width: 768px)");
	const deliveryTimes = [
		{
			value: "asap",
			label: "Standard delivery",
			description: "25–35 min · Driver assigned now",
			badge: "Fastest",
		},
		{ value: "5-00", label: "5:00 PM – 5:15 PM", description: "Prep starts at 4:45 PM" },
		{ value: "5-30", label: "5:30 PM – 5:45 PM", description: "Good if you're heading home" },
		{ value: "6-00", label: "6:00 PM – 6:15 PM", description: "Most popular · High demand" },
		{ value: "6-30", label: "6:30 PM – 6:45 PM", description: "Last slot before kitchen closes" },
	];
	let open = $state(false);
	let deliveryTime = $state("asap");

	function handleConfirm() {
		const selected = deliveryTimes.find(({ value }) => value === deliveryTime);
		if (!selected) return;

		open = false;
		toast("Delivery time confirmed", { description: selected.label });
	}
</script>

<Drawer.Root
	bind:open
	showSwipeHandle={!isDesktop.current}
	swipeDirection={isDesktop.current ? "right" : "down"}
>
	<Drawer.Trigger class={buttonVariants({ variant: "secondary" })}>Open Drawer</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>Pick a delivery time</Drawer.Title>
			<Drawer.Description>We'll prepare your order as soon as possible.</Drawer.Description>
		</Drawer.Header>
		<div class="flex-1 scroll-fade-y overflow-y-auto p-4">
			<RadioGroup.Root bind:value={deliveryTime} class="gap-2" aria-label="Delivery time">
				{#each deliveryTimes as time (time.value)}
					<Field.Label for={id + "-" + time.value}>
						<Field.Field orientation="horizontal">
							<Field.Content>
								<Field.Title class="flex items-center gap-2">
									{time.label}
									{#if time.badge}<Badge variant="secondary">{time.badge}</Badge>{/if}
								</Field.Title>
								<Field.Description>{time.description}</Field.Description>
							</Field.Content>
							<RadioGroup.Item value={time.value} id={id + "-" + time.value} />
						</Field.Field>
					</Field.Label>
				{/each}
			</RadioGroup.Root>
		</div>
		<Drawer.Footer>
			<Button onclick={handleConfirm} class="h-[34px]">Confirm Delivery Time</Button>
			<Drawer.Close class={buttonVariants({ variant: "outline" })}>Cancel</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
