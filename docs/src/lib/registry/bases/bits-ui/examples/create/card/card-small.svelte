<script lang="ts">
	import * as Button from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Small Size">
	<Card.Root size="sm" class="mx-auto w-full max-w-sm">
		<Card.Header>
			<Card.Title>Small Card</Card.Title>
			<Card.Description>This card uses the small size variant.</Card.Description>
		</Card.Header>
		<Card.Content>
			<p>
				The card component supports a size prop that can be set to "sm" for a more compact
				appearance.
			</p>
		</Card.Content>
		<Card.Footer>
			<Button.Root variant="outline" size="sm" class="w-full">Action</Button.Root>
		</Card.Footer>
	</Card.Root>
</Example>
