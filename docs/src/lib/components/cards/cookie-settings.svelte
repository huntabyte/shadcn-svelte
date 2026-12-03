<script lang="ts">
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Switch } from "$lib/registry/bases/bits-ui/ui/switch/index.js";
</script>

<Card.Root>
	<Card.Header>
		<Card.Title>Cookie Settings</Card.Title>
		<Card.Description>Manage your cookie settings here.</Card.Description>
	</Card.Header>
	<Card.Content class="grid gap-6">
		<Field.Field orientation="horizontal">
			<Field.Content>
				<Field.Label for="necessary">Strictly Necessary</Field.Label>
				<Field.Description>
					These cookies are essential in order to use the website and use its features.
				</Field.Description>
			</Field.Content>
			<Switch id="necessary" checked aria-label="Necessary" />
		</Field.Field>
		<Field.Field>
			<Button variant="outline">Save preferences</Button>
		</Field.Field>
	</Card.Content>
</Card.Root>
