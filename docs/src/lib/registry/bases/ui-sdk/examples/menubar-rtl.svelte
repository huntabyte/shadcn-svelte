<script lang="ts">
	import * as Menubar from "$lib/registry/bases/ui-sdk/ui/menubar/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Menubar.Root>
		<Menubar.Menu>
			<Menubar.Trigger>File</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="new">New file</Menubar.Item>
				<Menubar.Item value="open">Open file</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
		<Menubar.Menu>
			<Menubar.Trigger>Edit</Menubar.Trigger>
			<Menubar.Content>
				<Menubar.Item value="undo">Undo</Menubar.Item>
				<Menubar.Item value="redo">Redo</Menubar.Item>
			</Menubar.Content>
		</Menubar.Menu>
	</Menubar.Root>
</div>
