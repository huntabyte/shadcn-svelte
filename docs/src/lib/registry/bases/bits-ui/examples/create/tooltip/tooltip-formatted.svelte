<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Formatted Content">
	<Tooltip.Root>
		<Tooltip.Trigger>
			{#snippet child({ props })}
				<Button variant="outline" class="w-fit" {...props}>Status</Button>
			{/snippet}
		</Tooltip.Trigger>
		<Tooltip.Content>
			<div class="flex flex-col gap-1">
				<p class="font-semibold">Active</p>
				<p class="text-xs opacity-80">Last updated 2 hours ago</p>
			</div>
		</Tooltip.Content>
	</Tooltip.Root>
</Example>
