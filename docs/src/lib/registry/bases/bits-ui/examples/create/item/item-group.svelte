<script lang="ts">
	import * as Item from "$lib/registry/bases/bits-ui/ui/item/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="ItemGroup">
	<Item.Group>
		<Item.Root>
			<Item.Content>
				<Item.Title>Item 1</Item.Title>
				<Item.Description>First item in the group.</Item.Description>
			</Item.Content>
		</Item.Root>
		<Item.Root>
			<Item.Content>
				<Item.Title>Item 2</Item.Title>
				<Item.Description>Second item in the group.</Item.Description>
			</Item.Content>
		</Item.Root>
		<Item.Root>
			<Item.Content>
				<Item.Title>Item 3</Item.Title>
				<Item.Description>Third item in the group.</Item.Description>
			</Item.Content>
		</Item.Root>
	</Item.Group>
</Example>
