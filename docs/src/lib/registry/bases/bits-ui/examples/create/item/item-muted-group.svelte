<script lang="ts">
	import * as Item from "$lib/registry/bases/bits-ui/ui/item/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Muted - ItemGroup">
	<Item.Group>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>Item 1</Item.Title>
				<Item.Description>First item in muted group.</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">Action</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>Item 2</Item.Title>
				<Item.Description>Second item in muted group.</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">Action</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="muted">
			<Item.Content>
				<Item.Title>Item 3</Item.Title>
				<Item.Description>Third item in muted group.</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">Action</Button>
			</Item.Actions>
		</Item.Root>
	</Item.Group>
</Example>
