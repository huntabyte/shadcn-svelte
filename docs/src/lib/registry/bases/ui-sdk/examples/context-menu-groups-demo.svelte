<script lang="ts">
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
			<ContextMenu.Label>File</ContextMenu.Label>
			<ContextMenu.Item value="option-1">
				New File
				<ContextMenu.Shortcut>⌘N</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item value="option-2">
				Open File
				<ContextMenu.Shortcut>⌘O</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item value="option-3">
				Save
				<ContextMenu.Shortcut>⌘S</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Label>Edit</ContextMenu.Label>
			<ContextMenu.Item value="option-4">
				Undo
				<ContextMenu.Shortcut>⌘Z</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item value="option-5">
				Redo
				<ContextMenu.Shortcut>⇧⌘Z</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Item value="option-6">
				Cut
				<ContextMenu.Shortcut>⌘X</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item value="option-7">
				Copy
				<ContextMenu.Shortcut>⌘C</ContextMenu.Shortcut>
			</ContextMenu.Item>
			<ContextMenu.Item value="option-8">
				Paste
				<ContextMenu.Shortcut>⌘V</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
		<ContextMenu.Separator />
		<ContextMenu.Group>
			<ContextMenu.Item value="option-9" variant="destructive">
				Delete
				<ContextMenu.Shortcut>⌫</ContextMenu.Shortcut>
			</ContextMenu.Item>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
