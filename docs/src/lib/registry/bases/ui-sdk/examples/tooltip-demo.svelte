<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet render({ props })}
			<Button {...props} variant="outline">Hover</Button>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content>
		<p>Add to library</p>
	</Tooltip.Content>
</Tooltip.Root>
