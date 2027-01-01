<script lang="ts">
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import LogOutIcon from "@lucide/svelte/icons/log-out";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>Open</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Item value="option-1">
			<UserIcon />
			Profile
		</DropdownMenu.Item>
		<DropdownMenu.Item value="option-2">
			<CreditCardIcon />
			Billing
		</DropdownMenu.Item>
		<DropdownMenu.Item value="option-3">
			<SettingsIcon />
			Settings
		</DropdownMenu.Item>
		<DropdownMenu.Separator />
		<DropdownMenu.Item value="option-4" variant="destructive">
			<LogOutIcon />
			Log out
		</DropdownMenu.Item>
	</DropdownMenu.Content>
</DropdownMenu.Root>
