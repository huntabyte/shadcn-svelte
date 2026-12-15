<script lang="ts">
	import * as Sheet from "$lib/registry/bases/ui-sdk/ui/sheet/index.js";
	import { buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<Sheet.Root>
	<Sheet.Trigger class={buttonVariants({ variant: "outline" })}>Open Sheet</Sheet.Trigger>
	<Sheet.Content showCloseButton={false}>
		<Sheet.Header>
			<Sheet.Title>No Close Button</Sheet.Title>
			<Sheet.Description>
				Dismiss the panel with the Done button, Escape, or by clicking outside.
			</Sheet.Description>
		</Sheet.Header>
		<Sheet.Footer
			><Sheet.Close class={buttonVariants({ variant: "outline" })}>Done</Sheet.Close></Sheet.Footer
		>
	</Sheet.Content>
</Sheet.Root>
