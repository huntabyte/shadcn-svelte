<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/ui-sdk/ui/tooltip/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<Tooltip.Root>
	<Tooltip.Trigger>
		{#snippet render({ props })}
			<Button
				{...props}
				variant="outline"
				aria-disabled="true"
				class="inline-block w-fit cursor-not-allowed opacity-50"
				onclick={(event) => event.preventDefault()}
			>
				Disabled
			</Button>
		{/snippet}
	</Tooltip.Trigger>
	<Tooltip.Content>
		<p>This feature is currently unavailable</p>
	</Tooltip.Content>
</Tooltip.Root>
