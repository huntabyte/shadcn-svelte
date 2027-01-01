<script lang="ts">
	import MailIcon from "@lucide/svelte/icons/mail";
	import PlusIcon from "@lucide/svelte/icons/plus";
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";

	let count = $state(3);
</script>

<Sidebar.Provider class="min-h-48 w-full">
	<Sidebar.Root collapsible="none" class="rounded-lg border">
		<Sidebar.Header>Workspace</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Inbox</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton isActive><MailIcon /><span>Messages</span></Sidebar.MenuButton>
							<Sidebar.MenuBadge>{count}</Sidebar.MenuBadge>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>Archive</Sidebar.MenuButton>
							<Sidebar.MenuSub>
								<Sidebar.MenuSubItem
									><Sidebar.MenuSubButton href="#usage">Last month</Sidebar.MenuSubButton
									></Sidebar.MenuSubItem
								>
							</Sidebar.MenuSub>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton>Folders</Sidebar.MenuButton>
							<Sidebar.MenuAction aria-label="Add folder" onclick={() => (count += 1)}
								><PlusIcon /></Sidebar.MenuAction
							>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>Signed in to Workspace</Sidebar.Footer>
	</Sidebar.Root>
</Sidebar.Provider>
