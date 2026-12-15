<script lang="ts">
	import AudioWaveform from "@lucide/svelte/icons/audio-waveform";
	import BadgeCheck from "@lucide/svelte/icons/badge-check";
	import Bell from "@lucide/svelte/icons/bell";
	import BookOpen from "@lucide/svelte/icons/book-open";
	import Bot from "@lucide/svelte/icons/bot";
	import ChevronRight from "@lucide/svelte/icons/chevron-right";
	import ChevronsUpDown from "@lucide/svelte/icons/chevrons-up-down";
	import Command from "@lucide/svelte/icons/command";
	import CreditCard from "@lucide/svelte/icons/credit-card";
	import Ellipsis from "@lucide/svelte/icons/ellipsis";
	import Folder from "@lucide/svelte/icons/folder";
	import Forward from "@lucide/svelte/icons/forward";
	import Frame from "@lucide/svelte/icons/frame";
	import GalleryVerticalEnd from "@lucide/svelte/icons/gallery-vertical-end";
	import LogOut from "@lucide/svelte/icons/log-out";
	import Map from "@lucide/svelte/icons/map";
	import PieChart from "@lucide/svelte/icons/pie-chart";
	import Plus from "@lucide/svelte/icons/plus";
	import Settings2 from "@lucide/svelte/icons/settings-2";
	import Sparkles from "@lucide/svelte/icons/sparkles";
	import SquareTerminal from "@lucide/svelte/icons/square-terminal";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import * as Avatar from "$lib/registry/bases/ui-sdk/ui/avatar/index.js";
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import * as DropdownMenu from "$lib/registry/bases/ui-sdk/ui/dropdown-menu/index.js";
	import * as Sidebar from "$lib/registry/bases/ui-sdk/ui/sidebar/index.js";

	const teams = [
		{ name: "Acme Inc", icon: GalleryVerticalEnd, plan: "Enterprise" },
		{ name: "Acme Corp.", icon: AudioWaveform, plan: "Startup" },
		{ name: "Evil Corp.", icon: Command, plan: "Free" },
	];
	const sections = [
		{ name: "Playground", icon: SquareTerminal, links: ["History", "Starred", "Settings"] },
		{ name: "Models", icon: Bot, links: ["Genesis", "Explorer", "Quantum"] },
		{
			name: "Documentation",
			icon: BookOpen,
			links: ["Introduction", "Get Started", "Tutorials", "Changelog"],
		},
		{ name: "Settings", icon: Settings2, links: ["General", "Team", "Billing", "Limits"] },
	];
	const projects = [
		{ name: "Design Engineering", icon: Frame },
		{ name: "Sales & Marketing", icon: PieChart },
		{ name: "Travel", icon: Map },
	];
	const projectActions = [
		{ label: "View Project", icon: Folder },
		{ label: "Share Project", icon: Forward },
		{ label: "Delete Project", icon: Trash2 },
	];
	let activeTeam = $state(teams[0]);
</script>

{#snippet user()}
	<Avatar.Root class="size-8 rounded-lg">
		<Avatar.Image src="/avatars/shadcn.jpg" alt="shadcn" />
		<Avatar.Fallback class="rounded-lg">CN</Avatar.Fallback>
	</Avatar.Root>
	<span class="grid flex-1 text-start text-sm leading-tight">
		<span class="truncate font-medium">shadcn</span>
		<span class="truncate text-xs">m@example.com</span>
	</span>
{/snippet}

<Sidebar.Provider class="relative h-104 min-h-0 w-full overflow-hidden rounded-lg border">
	<Sidebar.Root collapsible="icon" class="md:absolute md:h-full">
		<Sidebar.Header>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet render({ props })}
								<Sidebar.MenuButton {...props} size="lg">
									<span
										class="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground"
									>
										<activeTeam.icon />
									</span>
									<span class="grid flex-1 text-start text-sm leading-tight">
										<span class="truncate font-semibold">{activeTeam.name}</span>
										<span class="truncate text-xs">{activeTeam.plan}</span>
									</span>
									<ChevronsUpDown class="ms-auto size-4" />
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content side="end" align="start" class="min-w-56 rounded-lg">
							<DropdownMenu.Group>
								<DropdownMenu.Label class="text-xs text-muted-foreground">Teams</DropdownMenu.Label>
								{#each teams as team, index (team.name)}
									<DropdownMenu.Item
										value={team.name}
										onSelect={() => (activeTeam = team)}
										class="gap-2 p-2"
									>
										<span class="flex size-6 items-center justify-center rounded-md border"
											><team.icon class="size-3.5 shrink-0" /></span
										>
										{team.name}
										<DropdownMenu.Shortcut>⌘{index + 1}</DropdownMenu.Shortcut>
									</DropdownMenu.Item>
								{/each}
							</DropdownMenu.Group>
							<DropdownMenu.Separator />
							<DropdownMenu.Item value="add-team" class="gap-2 p-2">
								<span
									class="flex size-6 items-center justify-center rounded-md border bg-transparent"
									><Plus class="size-4" /></span
								>
								<span class="font-medium text-muted-foreground">Add team</span>
							</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Header>
		<Sidebar.Content>
			<Sidebar.Group>
				<Sidebar.GroupLabel>Platform</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each sections as section (section.name)}
						<Sidebar.MenuItem>
							<Collapsible.Root
								defaultOpen={section.name === "Playground"}
								class="group/disclosure"
							>
								<Collapsible.Trigger>
									{#snippet render({ props })}
										<Sidebar.MenuButton {...props} tooltipContent={section.name}>
											<section.icon />
											<span>{section.name}</span>
											<ChevronRight
												class="ms-auto transition-transform duration-200 group-data-open/disclosure:rotate-90"
											/>
										</Sidebar.MenuButton>
									{/snippet}
								</Collapsible.Trigger>
								<Collapsible.Content>
									<Sidebar.MenuSub>
										{#each section.links as link (link)}
											<Sidebar.MenuSubItem>
												<Sidebar.MenuSubButton
													href="#sidebar-demo-content"
													onclick={(event) => event.preventDefault()}
												>
													<span>{link}</span>
												</Sidebar.MenuSubButton>
											</Sidebar.MenuSubItem>
										{/each}
									</Sidebar.MenuSub>
								</Collapsible.Content>
							</Collapsible.Root>
						</Sidebar.MenuItem>
					{/each}
				</Sidebar.Menu>
			</Sidebar.Group>
			<Sidebar.Group class="group-data-[collapsible=icon]:hidden">
				<Sidebar.GroupLabel>Projects</Sidebar.GroupLabel>
				<Sidebar.Menu>
					{#each projects as project (project.name)}
						<Sidebar.MenuItem>
							<Sidebar.MenuButton><project.icon /><span>{project.name}</span></Sidebar.MenuButton>
							<DropdownMenu.Root>
								<DropdownMenu.Trigger>
									{#snippet render({ props })}
										<Sidebar.MenuAction {...props} showOnHover aria-label="More">
											<Ellipsis />
										</Sidebar.MenuAction>
									{/snippet}
								</DropdownMenu.Trigger>
								<DropdownMenu.Content side="end" align="start" class="w-48 rounded-lg">
									{#each projectActions as action (action.label)}
										{#if action.label === "Delete Project"}<DropdownMenu.Separator />{/if}
										<DropdownMenu.Item value={action.label}>
											<action.icon class="text-muted-foreground" /><span>{action.label}</span>
										</DropdownMenu.Item>
									{/each}
								</DropdownMenu.Content>
							</DropdownMenu.Root>
						</Sidebar.MenuItem>
					{/each}
					<Sidebar.MenuItem>
						<Sidebar.MenuButton class="text-sidebar-foreground/70"
							><Ellipsis /><span>More</span></Sidebar.MenuButton
						>
					</Sidebar.MenuItem>
				</Sidebar.Menu>
			</Sidebar.Group>
		</Sidebar.Content>
		<Sidebar.Footer>
			<Sidebar.Menu>
				<Sidebar.MenuItem>
					<DropdownMenu.Root>
						<DropdownMenu.Trigger>
							{#snippet render({ props })}
								<Sidebar.MenuButton {...props} size="lg">
									{@render user()}
									<ChevronsUpDown class="ms-auto size-4" />
								</Sidebar.MenuButton>
							{/snippet}
						</DropdownMenu.Trigger>
						<DropdownMenu.Content side="end" align="end" sideOffset={4} class="min-w-56 rounded-lg">
							<DropdownMenu.Label class="p-0 font-normal">
								<span class="flex items-center gap-2 px-1 py-1.5 text-start text-sm"
									>{@render user()}</span
								>
							</DropdownMenu.Label>
							<DropdownMenu.Separator />
							<DropdownMenu.Item value="upgrade"><Sparkles />Upgrade to Pro</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item value="account"><BadgeCheck />Account</DropdownMenu.Item>
							<DropdownMenu.Item value="billing"><CreditCard />Billing</DropdownMenu.Item>
							<DropdownMenu.Item value="notifications"><Bell />Notifications</DropdownMenu.Item>
							<DropdownMenu.Separator />
							<DropdownMenu.Item value="log-out"><LogOut />Log out</DropdownMenu.Item>
						</DropdownMenu.Content>
					</DropdownMenu.Root>
				</Sidebar.MenuItem>
			</Sidebar.Menu>
		</Sidebar.Footer>
		<Sidebar.Rail />
	</Sidebar.Root>
	<Sidebar.Inset id="sidebar-demo-content">
		<header
			class="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12"
		>
			<div class="flex items-center gap-2 px-4"><Sidebar.Trigger class="-ms-1" /></div>
		</header>
	</Sidebar.Inset>
</Sidebar.Provider>
