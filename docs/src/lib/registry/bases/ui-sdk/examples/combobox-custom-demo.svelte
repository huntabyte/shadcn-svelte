<script lang="ts">
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import * as Combobox from "$lib/registry/bases/ui-sdk/ui/combobox/index.js";

	const people = [
		{ id: "andrea", name: "Andrea Flores", initials: "AF", role: "Design" },
		{ id: "chris", name: "Chris Park", initials: "CP", role: "Engineering" },
		{ id: "maya", name: "Maya Singh", initials: "MS", role: "Operations" },
	];
</script>

<Combobox.Root>
	<Combobox.Input aria-label="Assignee" placeholder="Choose an assignee" />
	<Combobox.Content class="min-w-56">
		<Combobox.Empty>No matching assignees.</Combobox.Empty>
		<Combobox.List>
			{#each people as person (person.id)}
				<Combobox.Item value={person.id} label={person.name}>
					<Avatar.Root size="sm"><Avatar.Fallback>{person.initials}</Avatar.Fallback></Avatar.Root>
					<span class="flex flex-col">
						<span>{person.name}</span>
						<span class="text-xs text-muted-foreground">{person.role}</span>
					</span>
				</Combobox.Item>
			{/each}
		</Combobox.List>
	</Combobox.Content>
</Combobox.Root>
