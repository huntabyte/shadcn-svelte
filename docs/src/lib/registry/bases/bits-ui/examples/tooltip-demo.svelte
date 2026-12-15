<script lang="ts">
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import { buttonVariants } from "$lib/registry/bases/bits-ui/ui/button/index.js";
</script>

<Tooltip.Provider>
	<Tooltip.Root>
		<Tooltip.Trigger class={buttonVariants({ variant: "outline" })}>Hover</Tooltip.Trigger>
		<Tooltip.Content>
			<p>Add to library</p>
		</Tooltip.Content>
	</Tooltip.Root>
</Tooltip.Provider>
