<script lang="ts">
	import CreditCardIcon from "@lucide/svelte/icons/credit-card";
	import SettingsIcon from "@lucide/svelte/icons/settings";
	import UserIcon from "@lucide/svelte/icons/user";
	import * as Command from "$lib/registry/bases/ui-sdk/ui/command/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(false);
	let selected = $state("");

	function selectCommand(label: string) {
		selected = label;
		open = false;
	}
</script>

<div class="flex flex-col gap-4">
	<Button onclick={() => (open = true)} variant="outline" class="w-fit">Open Menu</Button>
	<Command.Dialog bind:open>
		<Command.Root>
			<Command.Input aria-label="Search commands" placeholder="Type a command or search..." />
			<Command.Empty>No results found.</Command.Empty>
			<Command.List>
				<Command.Group heading="Settings">
					<Command.Item shortcut="mod+p" onSelect={() => selectCommand("Profile")}>
						<UserIcon />
						<span>Profile</span>
						<Command.Shortcut />
					</Command.Item>
					<Command.Item shortcut="mod+b" onSelect={() => selectCommand("Billing")}>
						<CreditCardIcon />
						<span>Billing</span>
						<Command.Shortcut />
					</Command.Item>
					<Command.Item shortcut="mod+s" onSelect={() => selectCommand("Settings")}>
						<SettingsIcon />
						<span>Settings</span>
						<Command.Shortcut />
					</Command.Item>
				</Command.Group>
			</Command.List>
		</Command.Root>
	</Command.Dialog>
	<p role="status" class="text-sm text-muted-foreground">
		{selected ? `Selected ${selected}` : ""}
	</p>
</div>
