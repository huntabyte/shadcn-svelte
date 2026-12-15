<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/bits-ui/ui/dropdown-menu/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Destructive Items">
	<DropdownMenu.Root>
		<DropdownMenu.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>Actions</Button>
			{/snippet}
		</DropdownMenu.Trigger>
		<DropdownMenu.Content>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="PencilIcon"
					tabler="IconPencil"
					hugeicons="EditIcon"
					phosphor="PencilIcon"
					remixicon="RiPencilLine"
				/>
				Edit
			</DropdownMenu.Item>
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="ShareIcon"
					tabler="IconShare"
					hugeicons="ShareIcon"
					phosphor="ShareIcon"
					remixicon="RiShareLine"
				/>
				Share
			</DropdownMenu.Item>
			<DropdownMenu.Separator />
			<DropdownMenu.Item>
				<IconPlaceholder
					lucide="ArchiveIcon"
					tabler="IconArchive"
					hugeicons="Archive02Icon"
					phosphor="ArchiveIcon"
					remixicon="RiArchiveLine"
				/>
				Archive
			</DropdownMenu.Item>
			<DropdownMenu.Item variant="destructive">
				<IconPlaceholder
					lucide="TrashIcon"
					tabler="IconTrash"
					hugeicons="DeleteIcon"
					phosphor="TrashIcon"
					remixicon="RiDeleteBinLine"
				/>
				Delete
			</DropdownMenu.Item>
		</DropdownMenu.Content>
	</DropdownMenu.Root>
</Example>
