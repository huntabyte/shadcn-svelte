<script lang="ts">
	import * as Command from "$lib/registry/bases/ui-sdk/ui/command/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(false);
</script>

<div class="flex flex-col gap-4">
	<Button onclick={() => (open = true)} variant="outline" class="w-fit">Open Menu</Button>
	<Command.Dialog bind:open>
		<Command.Root>
			<Command.Input aria-label="Search commands" placeholder="Type a command or search..." />
			<Command.List>
				<Command.Empty>No results found.</Command.Empty>
				<Command.Group heading="Suggestions">
					<Command.Item>Calendar</Command.Item>
					<Command.Item>Search Emoji</Command.Item>
					<Command.Item>Calculator</Command.Item>
				</Command.Group>
			</Command.List>
		</Command.Root>
	</Command.Dialog>
</div>
