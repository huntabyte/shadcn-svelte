<script lang="ts">
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger>
		{#snippet render({ props })}
			<Button {...props} variant="ghost" size="icon" class="rounded-full">
				<Avatar.Root>
					<Avatar.Image src="https://github.com/shadcn.png" alt="shadcn" />
					<Avatar.Fallback>CN</Avatar.Fallback>
				</Avatar.Root>
			</Button>
		{/snippet}
	</DropdownMenu.Trigger>
	<DropdownMenu.Content class="w-32">
		<DropdownMenu.Group>
			<DropdownMenu.Item value="option-1">Profile</DropdownMenu.Item>
			<DropdownMenu.Item value="option-2">Billing</DropdownMenu.Item>
			<DropdownMenu.Item value="option-3">Settings</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Group>
			<DropdownMenu.Item value="option-4" variant="destructive">Log out</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
