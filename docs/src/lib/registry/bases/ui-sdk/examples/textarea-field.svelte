<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
</script>

<Field.Field>
	<Field.Label for="textarea-message">Message</Field.Label>
	<Field.Description id="textarea-message-help">Enter your message below.</Field.Description>
	<Textarea
		id="textarea-message"
		aria-describedby="textarea-message-help"
		placeholder="Type your message here."
	/>
</Field.Field>
