<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Tabs.Root defaultValue="overview" class="w-full max-w-sm">
		<Tabs.List>
			<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
			<Tabs.Trigger value="activity">Activity</Tabs.Trigger>
		</Tabs.List>
		<Tabs.Content value="overview">You have three active projects.</Tabs.Content>
		<Tabs.Content value="activity">No recent activity.</Tabs.Content>
	</Tabs.Root>
</div>
