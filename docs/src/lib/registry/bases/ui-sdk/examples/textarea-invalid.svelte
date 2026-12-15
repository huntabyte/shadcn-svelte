<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
</script>

<Field.Field data-invalid>
	<Field.Label for="textarea-invalid">Message</Field.Label>
	<Textarea
		id="textarea-invalid"
		aria-describedby="textarea-invalid-help"
		placeholder="Type your message here."
		aria-invalid
	/>
	<Field.Description id="textarea-invalid-help">Please enter a valid message.</Field.Description>
</Field.Field>
