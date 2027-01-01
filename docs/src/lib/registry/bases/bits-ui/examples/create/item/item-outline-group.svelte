<script lang="ts">
	import * as Item from "$lib/registry/bases/bits-ui/ui/item/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Outline - ItemGroup">
	<Item.Group>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>Item 1</Item.Title>
				<Item.Description>First item with icon.</Item.Description>
			</Item.Content>
		</Item.Root>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>Item 2</Item.Title>
				<Item.Description>Second item with icon.</Item.Description>
			</Item.Content>
		</Item.Root>
		<Item.Root variant="outline">
			<Item.Media variant="icon">
				<IconPlaceholder
					lucide="InboxIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
			</Item.Media>
			<Item.Content>
				<Item.Title>Item 3</Item.Title>
				<Item.Description>Third item with icon.</Item.Description>
			</Item.Content>
		</Item.Root>
	</Item.Group>
</Example>
