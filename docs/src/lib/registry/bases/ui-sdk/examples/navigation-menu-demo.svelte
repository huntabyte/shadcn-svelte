<script lang="ts">
	import CircleAlertIcon from "@lucide/svelte/icons/circle-alert";
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import CircleDashedIcon from "@lucide/svelte/icons/circle-dashed";
	import * as NavigationMenu from "$lib/registry/bases/ui-sdk/ui/navigation-menu/index.js";

	const guides = [
		{
			title: "Introduction",
			href: "/docs",
			description: "Reusable components built with Tailwind CSS.",
		},
		{
			title: "Installation",
			href: "/docs/installation",
			description: "Install dependencies and structure your app.",
		},
		{
			title: "Typography",
			href: "/docs/components/ui-sdk/typography",
			description: "Styles for headings, paragraphs, and lists.",
		},
	];
	const components = [
		{
			title: "Alert Dialog",
			slug: "alert-dialog",
			description: "Show important information and ask for a response.",
		},
		{ title: "Hover Card", slug: "hover-card", description: "Preview the content behind a link." },
		{ title: "Progress", slug: "progress", description: "Show how far a task has progressed." },
		{
			title: "Scroll Area",
			slug: "scroll-area",
			description: "Add custom scrollbars to overflowing content.",
		},
		{ title: "Tabs", slug: "tabs", description: "Switch between sections of content." },
		{
			title: "Tooltip",
			slug: "tooltip",
			description: "Provide context on hover or keyboard focus.",
		},
	];
</script>

{#snippet link(href: string, title: string, description: string)}
	<li>
		<NavigationMenu.Link {href}>
			<div class="flex flex-col gap-1 text-sm">
				<div class="leading-none font-medium">{title}</div>
				<div class="line-clamp-2 text-muted-foreground">{description}</div>
			</div>
		</NavigationMenu.Link>
	</li>
{/snippet}

<NavigationMenu.Root aria-label="Documentation">
	<NavigationMenu.List>
		<NavigationMenu.Item value="getting-started">
			<NavigationMenu.Trigger>Getting started</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="w-[min(24rem,calc(100vw-3rem))]">
					{#each guides as guide (guide.href)}
						{@render link(guide.href, guide.title, guide.description)}
					{/each}
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="components" class="hidden md:flex">
			<NavigationMenu.Trigger>Components</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="grid w-[400px] gap-2 md:w-[500px] md:grid-cols-2 lg:w-[600px]">
					{#each components as component (component.slug)}
						{@render link(
							"/docs/components/ui-sdk/" + component.slug,
							component.title,
							component.description
						)}
					{/each}
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="with-icon">
			<NavigationMenu.Trigger>With Icon</NavigationMenu.Trigger>
			<NavigationMenu.Content>
				<ul class="grid w-[200px]">
					<li>
						<NavigationMenu.Link href="#backlog" class="flex-row items-center gap-2"
							><CircleAlertIcon /> Backlog</NavigationMenu.Link
						>
						<NavigationMenu.Link href="#todo" class="flex-row items-center gap-2"
							><CircleDashedIcon /> To Do</NavigationMenu.Link
						>
						<NavigationMenu.Link href="#done" class="flex-row items-center gap-2"
							><CircleCheckIcon /> Done</NavigationMenu.Link
						>
					</li>
				</ul>
			</NavigationMenu.Content>
		</NavigationMenu.Item>
		<NavigationMenu.Item value="docs">
			<NavigationMenu.Link href="/docs" class={NavigationMenu.navigationMenuTriggerStyle()}
				>Docs</NavigationMenu.Link
			>
		</NavigationMenu.Item>
	</NavigationMenu.List>
</NavigationMenu.Root>
