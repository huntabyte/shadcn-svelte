<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<Field.Field>
	<Field.Label for="input-field-username">Username</Field.Label>
	<Input id="input-field-username" type="text" placeholder="Enter your username" />
	<Field.Description>Choose a unique username for your account.</Field.Description>
</Field.Field>
