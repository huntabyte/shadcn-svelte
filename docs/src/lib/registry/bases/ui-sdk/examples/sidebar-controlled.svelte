<script lang="ts">
	import FolderIcon from "@lucide/svelte/icons/folder";
	import HouseIcon from "@lucide/svelte/icons/house";
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let open = $state(true);
</script>

<Sidebar.Provider
	bind:open
	class="relative isolate min-h-64 w-full overflow-hidden rounded-lg border"
	style="--sidebar-width: 11rem"
>
	<Sidebar.Root collapsible="icon" class="absolute h-full">
		<Sidebar.Header>Workspace</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Project</Sidebar.GroupLabel>
				<Sidebar.GroupContent>
					<Sidebar.Menu>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton isActive tooltipContent="Overview"
								><HouseIcon /><span>Overview</span></Sidebar.MenuButton
							>
						</Sidebar.MenuItem>
						<Sidebar.MenuItem>
							<Sidebar.MenuButton tooltipContent="Files"
								><FolderIcon /><span>Files</span></Sidebar.MenuButton
							>
						</Sidebar.MenuItem>
					</Sidebar.Menu>
				</Sidebar.GroupContent>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Rail />
	</Sidebar.Root>
	<Sidebar.Inset>
		<div class="flex flex-wrap items-center gap-3 p-3">
			<Sidebar.Trigger />
			<Button variant="outline" onclick={() => (open = !open)} class="hidden md:inline-flex">
				{open ? "Collapse sidebar" : "Expand sidebar"}
			</Button>
		</div>
	</Sidebar.Inset>
</Sidebar.Provider>
