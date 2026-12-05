<script lang="ts">
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";

	let showBookmarksBar = $state(true);
	let showFullURLs = $state(false);
	let showDeveloperTools = $state(true);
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
			<ContextMenu.CheckboxItem value="option-1" bind:checked={showBookmarksBar}>
				Show Bookmarks Bar
			</ContextMenu.CheckboxItem>
			<ContextMenu.CheckboxItem value="option-2" bind:checked={showFullURLs}
				>Show Full URLs</ContextMenu.CheckboxItem
			>
			<ContextMenu.CheckboxItem value="option-3" bind:checked={showDeveloperTools}>
				Show Developer Tools
			</ContextMenu.CheckboxItem>
		</ContextMenu.Group>
	</ContextMenu.Content>
</ContextMenu.Root>
