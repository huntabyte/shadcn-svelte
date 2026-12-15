<script lang="ts">
	import * as Menubar from "$lib/registry/bases/ui-sdk/ui/menubar/index.js";

	let showBookmarksBar = $state(false);
	let showFullURLs = $state(true);
	let strikethrough = $state(true);
	let code = $state(false);
	let superscript = $state(false);
</script>

<Menubar.Root class="w-72">
	<Menubar.Menu>
		<Menubar.Trigger>View</Menubar.Trigger>
		<Menubar.Content class="w-64">
			<Menubar.CheckboxItem value="showBookmarksBar" bind:checked={showBookmarksBar}>
				Always Show Bookmarks Bar
			</Menubar.CheckboxItem>
			<Menubar.CheckboxItem value="showFullURLs" bind:checked={showFullURLs}
				>Always Show Full URLs</Menubar.CheckboxItem
			>
			<Menubar.Separator />
			<Menubar.Item inset>
				Reload <Menubar.Shortcut>⌘R</Menubar.Shortcut>
			</Menubar.Item>
			<Menubar.Item disabled inset>
				Force Reload <Menubar.Shortcut>⇧⌘R</Menubar.Shortcut>
			</Menubar.Item>
		</Menubar.Content>
	</Menubar.Menu>
	<Menubar.Menu>
		<Menubar.Trigger>Format</Menubar.Trigger>
		<Menubar.Content>
			<Menubar.CheckboxItem value="strikethrough" bind:checked={strikethrough}
				>Strikethrough</Menubar.CheckboxItem
			>
			<Menubar.CheckboxItem value="code" bind:checked={code}>Code</Menubar.CheckboxItem>
			<Menubar.CheckboxItem value="superscript" bind:checked={superscript}
				>Superscript</Menubar.CheckboxItem
			>
		</Menubar.Content>
	</Menubar.Menu>
</Menubar.Root>
