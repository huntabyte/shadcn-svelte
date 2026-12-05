<script lang="ts">
	import MaximizeIcon from "@lucide/svelte/icons/maximize";
	import MinimizeIcon from "@lucide/svelte/icons/minimize";
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";

	let isOpen = $state(false);
</script>

<Card.Root class="mx-auto w-full max-w-xs" size="sm">
	<Card.Header>
		<Card.Title>Radius</Card.Title>
		<Card.Description>Set the corner radius of the element.</Card.Description>
	</Card.Header>
	<Card.Content>
		<Collapsible.Root bind:open={isOpen} class="flex items-start gap-2">
			<Field.Group class="grid w-full grid-cols-2 gap-2">
				<Field.Field>
					<Field.Label for="radius-top-left" class="sr-only">Radius Top Left</Field.Label>
					<Input id="radius-top-left" placeholder="0" defaultValue="0" />
				</Field.Field>
				<Field.Field>
					<Field.Label for="radius-top-right" class="sr-only">Radius Top Right</Field.Label>
					<Input id="radius-top-right" placeholder="0" defaultValue="0" />
				</Field.Field>
				<Collapsible.Content class="col-span-full grid grid-cols-subgrid gap-2">
					<Field.Field>
						<Field.Label for="radius-bottom-left" class="sr-only">Radius Bottom Left</Field.Label>
						<Input id="radius-bottom-left" placeholder="0" defaultValue="0" />
					</Field.Field>
					<Field.Field>
						<Field.Label for="radius-bottom-right" class="sr-only">Radius Bottom Right</Field.Label>
						<Input id="radius-bottom-right" placeholder="0" defaultValue="0" />
					</Field.Field>
				</Collapsible.Content>
			</Field.Group>
			<Collapsible.Trigger>
				{#snippet render({ props })}
					<Button
						{...props}
						variant="outline"
						size="icon"
						aria-label="Toggle additional corner radii"
					>
						{#if isOpen}
							<MinimizeIcon />
						{:else}
							<MaximizeIcon />
						{/if}
					</Button>
				{/snippet}
			</Collapsible.Trigger>
		</Collapsible.Root>
	</Card.Content>
</Card.Root>
