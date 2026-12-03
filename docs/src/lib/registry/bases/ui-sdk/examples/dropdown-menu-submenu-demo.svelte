<script lang="ts">
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<DropdownMenu.Root>
	<DropdownMenu.Trigger class={buttonVariants({ variant: "outline" })}>Open</DropdownMenu.Trigger>
	<DropdownMenu.Content>
		<DropdownMenu.Group>
			<DropdownMenu.Item value="option-1">Team</DropdownMenu.Item>
			<DropdownMenu.Sub>
				<DropdownMenu.SubTrigger>Invite users</DropdownMenu.SubTrigger>
				<DropdownMenu.SubContent>
					<DropdownMenu.Item value="option-2">Email</DropdownMenu.Item>
					<DropdownMenu.Item value="option-3">Message</DropdownMenu.Item>
					<DropdownMenu.Sub>
						<DropdownMenu.SubTrigger>More options</DropdownMenu.SubTrigger>
						<DropdownMenu.SubContent>
							<DropdownMenu.Item value="option-4">Calendly</DropdownMenu.Item>
							<DropdownMenu.Item value="option-5">Slack</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item value="option-6">Webhook</DropdownMenu.Item>
						</DropdownMenu.SubContent>
					</DropdownMenu.Sub>
					<DropdownMenu.Separator />
					<DropdownMenu.Item value="option-7">Advanced...</DropdownMenu.Item>
				</DropdownMenu.SubContent>
			</DropdownMenu.Sub>
			<DropdownMenu.Item value="option-8">
				New Team
				<DropdownMenu.Shortcut>⌘+T</DropdownMenu.Shortcut>
			</DropdownMenu.Item>
		</DropdownMenu.Group>
	</DropdownMenu.Content>
</DropdownMenu.Root>
