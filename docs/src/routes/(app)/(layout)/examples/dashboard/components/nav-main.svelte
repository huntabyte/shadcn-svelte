<script lang="ts">
	import * as Sidebar from "$lib/registry/ui/sidebar/index.js";
	import type DashboardIcon from "@tabler/icons-svelte/icons/dashboard";

	let { items }: { items: { title: string; url: string; icon?: typeof DashboardIcon }[] } =
		$props();
</script>

<Sidebar.Group>
	<Sidebar.GroupContent>
		<Sidebar.GroupLabel>Home</Sidebar.GroupLabel>
		<Sidebar.Menu>
			{#each items as item (item.title)}
				<Sidebar.MenuItem>
					<Sidebar.MenuButton tooltipContent={item.title}>
						{#if item.icon}
							<item.icon />
						{/if}
						<span>{item.title}</span>
					</Sidebar.MenuButton>
				</Sidebar.MenuItem>
			{/each}
		</Sidebar.Menu>
	</Sidebar.GroupContent>
</Sidebar.Group>
