<script lang="ts">
	import * as Drawer from "$lib/registry/bases/ui-sdk/ui/drawer/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	const SNAP_POINTS: [`${number}px`, number] = ["496px", 1];

	let snapPoint = $state<(typeof SNAP_POINTS)[number] | null>(SNAP_POINTS[0]);
</script>

<Drawer.Root snapPoints={SNAP_POINTS} bind:snapPoint>
	<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>Open Snap Drawer</Drawer.Trigger>
	<Drawer.Content class="h-full data-[side=bottom]:max-h-[97%]">
		<Drawer.Header>
			<Drawer.Title>Snap points</Drawer.Title>
			<Drawer.Description>
				Drag the drawer to snap between a compact peek and a near full-height view.
			</Drawer.Description>
		</Drawer.Header>
		<div class="p-4">
			<div class="h-80 w-full rounded-2xl bg-muted"></div>
		</div>
		<Drawer.Footer>
			<Drawer.Close class={buttonVariants()}>Close</Drawer.Close>
		</Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
