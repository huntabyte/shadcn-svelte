<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";

	const tabs = [
		{
			value: "overview",
			label: "Overview",
			description:
				"View your key metrics and recent project activity. Track progress across all your active projects.",
			detail: "You have 12 active projects and 3 pending tasks.",
		},
		{
			value: "analytics",
			label: "Analytics",
			description:
				"Track performance and user engagement metrics. Monitor trends and identify growth opportunities.",
			detail: "Page views are up 25% compared to last month.",
		},
		{
			value: "reports",
			label: "Reports",
			description:
				"Generate and download your detailed reports. Export data in multiple formats for analysis.",
			detail: "You have 5 reports ready and available to export.",
		},
		{
			value: "settings",
			label: "Settings",
			description:
				"Manage your account preferences and options. Customize your experience to fit your needs.",
			detail: "Configure notifications, security, and themes.",
		},
	];
</script>

<Tabs.Root defaultValue="overview" class="w-[400px] max-w-full">
	<Tabs.List aria-label="Dashboard">
		{#each tabs as tab (tab.value)}
			<Tabs.Trigger value={tab.value}>{tab.label}</Tabs.Trigger>
		{/each}
	</Tabs.List>
	{#each tabs as tab (tab.value)}
		<Tabs.Content value={tab.value}>
			<div
				class="flex flex-col gap-4 rounded-xl bg-card py-4 text-sm text-card-foreground ring-1 ring-foreground/10"
			>
				<div class="flex flex-col gap-1 px-4">
					<div class="text-base font-medium">{tab.label}</div>
					<div class="text-muted-foreground">{tab.description}</div>
				</div>
				<div class="px-4 text-muted-foreground">{tab.detail}</div>
			</div>
		</Tabs.Content>
	{/each}
</Tabs.Root>
