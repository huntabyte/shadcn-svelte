<script lang="ts">
	import * as ButtonGroup from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<Field.Field>
	<Field.Label for="input-button-group">Search</Field.Label>
	<ButtonGroup.Root>
		<Input id="input-button-group" placeholder="Type to search..." />
		<Button variant="outline">Search</Button>
	</ButtonGroup.Root>
</Field.Field>
