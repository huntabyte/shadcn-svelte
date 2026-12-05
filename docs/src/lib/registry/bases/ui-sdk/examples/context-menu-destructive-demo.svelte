<script lang="ts">
	import PencilIcon from "@lucide/svelte/icons/pencil";
	import ShareIcon from "@lucide/svelte/icons/share";
	import TrashIcon from "@lucide/svelte/icons/trash";
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";
</script>

<ContextMenu.Root>
	<ContextMenu.Trigger
		role="group"
		tabindex={0}
		aria-keyshortcuts="Shift+F10"
		aria-label="Context menu"
		class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm focus-visible:outline-2 focus-visible:outline-ring"
	>
		<span class="hidden pointer-fine:inline-block">Right click here</span>
		<span class="hidden pointer-coarse:inline-block">Long press here</span>
	</ContextMenu.Trigger>
	<ContextMenu.Content aria-label="Context menu">
		<ContextMenu.Group>
			<ContextMenu.Item value="option-1">
				<PencilIcon />
				Edit
			</ContextMenu.Item>
			<ContextMenu.Item value="option-2">
				<ShareIcon />
				Share
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Item value="option-3" variant="destructive">
				<TrashIcon />
				Delete
			</ContextMenu.Item>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
