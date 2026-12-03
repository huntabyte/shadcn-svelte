<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>Open</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Group>
			<DropdownMenu.Label>My Account</DropdownMenu.Label>
			<DropdownMenu.Item value="option-1">Profile</DropdownMenu.Item>
			<DropdownMenu.Item value="option-2">Billing</DropdownMenu.Item>
			<DropdownMenu.Item value="option-3">Settings</DropdownMenu.Item>
		</DropdownMenu.Group>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="option-4">GitHub</DropdownMenu.Item>
		<DropdownMenu.Item value="option-5">Support</DropdownMenu.Item>
		<DropdownMenu.Item value="option-6" disabled>API</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
