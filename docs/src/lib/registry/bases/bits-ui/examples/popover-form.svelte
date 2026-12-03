<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/bits-ui/ui/popover/index.js";
	import { buttonVariants } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<Popover.Root>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })}>Open Popover</Popover.Trigger>
	<Popover.Content class="w-64" align="start">
		<Popover.Header>
			<Popover.Title>Dimensions</Popover.Title>
			<Popover.Description>Set the dimensions for the layer.</Popover.Description>
		</Popover.Header>
		<Field.Group class="gap-4">
			<Field.Field orientation="horizontal">
				<Field.Label for="width" class="w-1/2">Width</Field.Label>
				<Input id="width" value="100%" />
			</Field.Field>
			<Field.Field orientation="horizontal">
				<Field.Label for="height" class="w-1/2">Height</Field.Label>
				<Input id="height" value="25px" />
			</Field.Field>
		</Field.Group>
	</Popover.Content>
</Popover.Root>
