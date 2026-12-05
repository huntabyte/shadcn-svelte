<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
</script>

<Tabs.Root defaultValue="overview">
	<Tabs.List aria-label="Dashboard" variant="line">
		<Tabs.Trigger value="overview">Overview</Tabs.Trigger>
		<Tabs.Trigger value="analytics">Analytics</Tabs.Trigger>
		<Tabs.Trigger value="reports">Reports</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>
