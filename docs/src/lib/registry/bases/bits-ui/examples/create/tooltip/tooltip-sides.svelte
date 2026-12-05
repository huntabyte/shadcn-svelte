<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Sides">
	<div class="flex flex-wrap gap-2">
		{#each ["top", "right", "bottom", "left"] as const as side (side)}
			<Tooltip.Root>
				<Tooltip.Trigger>
					{#snippet child({ props })}
						<Button variant="outline" class="w-fit capitalize" {...props}>{side}</Button>
					{/snippet}
				</Tooltip.Trigger>
				<Tooltip.Content {side}>
					<p>Add to library</p>
				</Tooltip.Content>
			</Tooltip.Root>
		{/each}
	</div>
</Example>
