<script lang="ts">
	import * as Command from "$lib/registry/bases/ui-sdk/ui/command/index.js";
</script>

<div dir="rtl" class="w-full">
	<Command.Root class="w-full max-w-xs rounded-lg border">
		<Command.Input aria-label="Search commands" placeholder="Search commands..." />
		<Command.List>
			<Command.Empty>No commands found.</Command.Empty>
			<Command.Group heading="Project">
				<Command.Item value="settings">Settings</Command.Item>
				<Command.Item value="billing">Billing</Command.Item>
			</Command.Group>
		</Command.List>
	</Command.Root>
</div>
