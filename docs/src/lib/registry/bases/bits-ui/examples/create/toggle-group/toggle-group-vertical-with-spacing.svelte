<script lang="ts">
	import * as ToggleGroup from "$lib/registry/bases/bits-ui/ui/toggle-group/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	let value = $state("top");
</script>

<Example title="Vertical With Spacing">
	<ToggleGroup.Root
		size="sm"
		type="single"
		bind:value
		variant="outline"
		orientation="vertical"
		spacing={1}
	>
		<ToggleGroup.Item value="top" aria-label="Toggle top">Top</ToggleGroup.Item>
		<ToggleGroup.Item value="bottom" aria-label="Toggle bottom">Bottom</ToggleGroup.Item>
		<ToggleGroup.Item value="left" aria-label="Toggle left">Left</ToggleGroup.Item>
		<ToggleGroup.Item value="right" aria-label="Toggle right">Right</ToggleGroup.Item>
	</ToggleGroup.Root>
</Example>
