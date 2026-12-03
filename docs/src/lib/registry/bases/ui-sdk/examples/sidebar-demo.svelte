<script lang="ts">
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";
</script>

<Sidebar.Provider class="min-h-48 w-full">
	<Sidebar.Root collapsible="none" class="rounded-md border">
		<Sidebar.Header>Workspace</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Project</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						<Sidebar.MenuItem
							><Sidebar.MenuButton isActive>Overview</Sidebar.MenuButton></Sidebar.MenuItem
						>
						<Sidebar.MenuItem><Sidebar.MenuButton>Activity</Sidebar.MenuButton></Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
	</Sidebar.Root>
</Sidebar.Provider>
