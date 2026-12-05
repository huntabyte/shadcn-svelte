<script lang="ts">
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
</script>

<Tabs.Root defaultValue="home">
	<Tabs.List aria-label="Main pages">
		<Tabs.Trigger value="home">Home</Tabs.Trigger>
		<Tabs.Trigger value="settings" disabled>Disabled</Tabs.Trigger>
	</Tabs.List>
</Tabs.Root>
