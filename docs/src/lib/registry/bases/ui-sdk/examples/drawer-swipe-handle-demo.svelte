<script lang="ts">
	import * as Drawer from "$lib/registry/bases/ui-sdk/ui/drawer/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<Drawer.Root showSwipeHandle>
	<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>Open drawer</Drawer.Trigger>
	<Drawer.Content>
		<Drawer.Header>
			<Drawer.Title>Shipping details</Drawer.Title>
			<Drawer.Description>Drag the handle down or press Escape to close.</Drawer.Description>
		</Drawer.Header>
		<Drawer.Footer><Drawer.Close>Done</Drawer.Close></Drawer.Footer>
	</Drawer.Content>
</Drawer.Root>
