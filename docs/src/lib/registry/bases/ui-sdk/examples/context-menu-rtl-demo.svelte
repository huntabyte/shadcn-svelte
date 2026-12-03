<script lang="ts">
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";
</script>

<div dir="rtl" class="w-full">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			class="flex h-32 w-full max-w-xs items-center justify-center rounded-md border border-dashed"
		>
			Right-click for actions
		</ContextMenu.Trigger>
		<ContextMenu.Content>
			<ContextMenu.Item value="copy">Copy</ContextMenu.Item>
			<ContextMenu.Item value="rename">Rename</ContextMenu.Item>
		</ContextMenu.Content>
	</ContextMenu.Root>
</div>
