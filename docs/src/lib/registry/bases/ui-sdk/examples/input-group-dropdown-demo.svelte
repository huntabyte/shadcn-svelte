<script lang="ts">
	import ChevronDownIcon from "@lucide/svelte/icons/chevron-down";
	import MoreHorizontalIcon from "@lucide/svelte/icons/more-horizontal";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
</script>

<div class="grid w-full max-w-sm gap-4">
	<InputGroup.Root>
		<InputGroup.Input aria-label="File name" placeholder="Enter file name" />
		<InputGroup.Addon align="inline-end">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet render({ props })}
						<InputGroup.Button {...props} variant="ghost" aria-label="More" size="icon-xs">
							<MoreHorizontalIcon />
						</InputGroup.Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
					<DropdownMenu.Group>
						<DropdownMenu.Item value="option-1">Settings</DropdownMenu.Item>
						<DropdownMenu.Item value="option-2">Copy path</DropdownMenu.Item>
						<DropdownMenu.Item value="option-3">Open location</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input aria-label="Search query" placeholder="Enter search query" />
		<InputGroup.Addon align="inline-end">
			<DropdownMenu.Root>
				<DropdownMenu.Trigger>
					{#snippet render({ props })}
						<InputGroup.Button {...props} variant="ghost" class="!pe-1.5 text-xs">
							Search In... <ChevronDownIcon class="size-3" />
						</InputGroup.Button>
					{/snippet}
				</DropdownMenu.Trigger>
				<DropdownMenu.Content align="end" sideOffset={8} alignOffset={-4}>
					<DropdownMenu.Group>
						<DropdownMenu.Item value="option-4">Documentation</DropdownMenu.Item>
						<DropdownMenu.Item value="option-5">Blog Posts</DropdownMenu.Item>
						<DropdownMenu.Item value="option-6">Changelog</DropdownMenu.Item>
					</DropdownMenu.Group>
				</DropdownMenu.Content>
			</DropdownMenu.Root>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
