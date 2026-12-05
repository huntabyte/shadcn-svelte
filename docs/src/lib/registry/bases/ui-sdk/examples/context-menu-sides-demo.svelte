<script lang="ts">
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";

	const sides = ["top", "right", "bottom", "left"] as const;
</script>

<div class="grid w-full max-w-sm grid-cols-2 gap-4">
	{#each sides as side (side)}
		<ContextMenu.Root>
			<ContextMenu.Trigger
				role="group"
				tabindex={0}
				aria-keyshortcuts="Shift+F10"
				aria-label="Context menu"
				class="flex aspect-video w-full max-w-xs items-center justify-center rounded-xl border border-dashed text-sm focus-visible:outline-2 focus-visible:outline-ring"
			>
				<span class="hidden pointer-fine:inline-block">Right click ({side})</span>
				<span class="hidden pointer-coarse:inline-block">Long press ({side})</span>
			</ContextMenu.Trigger>
			<ContextMenu.Content aria-label="Context menu" {side}>
				<ContextMenu.Group>
					<ContextMenu.Item value="option-1">Back</ContextMenu.Item>
					<ContextMenu.Item value="option-2">Forward</ContextMenu.Item>
					<ContextMenu.Item value="option-3">Reload</ContextMenu.Item>
				</ContextMenu.Group>
			</ContextMenu.Content>
		</ContextMenu.Root>
	{/each}
</div>
