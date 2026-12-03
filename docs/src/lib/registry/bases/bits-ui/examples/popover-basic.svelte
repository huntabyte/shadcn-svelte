<script lang="ts">
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/bases/bits-ui/ui/button/index.js";
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "outline", class: "w-fit" })}
		>Open Popover</Popover.Trigger
	>
	<Popover.Content align="start">
		<Popover.Header>
			<Popover.Title>Dimensions</Popover.Title>
			<Popover.Description>Set the dimensions for the layer.</Popover.Description>
		</Popover.Header>
	</Popover.Content>
</Popover.Root>
