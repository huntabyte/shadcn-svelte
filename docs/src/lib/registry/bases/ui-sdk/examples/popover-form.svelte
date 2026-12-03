<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Popover from "$lib/registry/bases/ui-sdk/ui/popover/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";

	let open = $state(false);
</script>

<Popover.Root bind:open>
	<Popover.Trigger class={buttonVariants({ variant: "outline" })}>Open Popover</Popover.Trigger>
	<Popover.Content class="w-64" align="start">
		<Popover.Header>
			<Popover.Title>Dimensions</Popover.Title>
			<Popover.Description>Set the dimensions for the layer.</Popover.Description>
		</Popover.Header>
		<form
			class="grid gap-3"
			onsubmit={(event) => {
				event.preventDefault();
				open = false;
			}}
		>
			<Field.Group class="gap-4">
				<Field.Field orientation="horizontal">
					<Field.Label for="popover-form-width" class="w-1/2">Width</Field.Label>
					<Input id="popover-form-width" defaultValue="100%" />
				</Field.Field>
				<Field.Field orientation="horizontal">
					<Field.Label for="popover-form-height" class="w-1/2">Height</Field.Label>
					<Input id="popover-form-height" defaultValue="25px" />
				</Field.Field>
			</Field.Group>
			<Button type="submit" size="sm">Apply dimensions</Button>
		</form>
	</Popover.Content>
</Popover.Root>
