<script lang="ts">
	import * as ToggleGroup from "$lib/registry/bases/ui-sdk/ui/toggle-group/index.js";
</script>

<ToggleGroup.Root aria-label="Time range" variant="outline" defaultValue={["all"]}>
	<ToggleGroup.Item value="all" aria-label="Toggle all">All</ToggleGroup.Item>
	<ToggleGroup.Item value="missed" aria-label="Toggle missed">Missed</ToggleGroup.Item>
</ToggleGroup.Root>
