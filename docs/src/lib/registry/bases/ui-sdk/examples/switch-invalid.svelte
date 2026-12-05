<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Switch } from "$lib/registry/bases/ui-sdk/ui/switch/index.js";
</script>

<Field.Field orientation="horizontal" class="max-w-sm" data-invalid>
	<Field.Content>
		<Field.Label for="switch-terms">Accept terms and conditions</Field.Label>
		<Field.Description id="switch-terms-description"
			>You must accept the terms and conditions to continue.</Field.Description
		>
	</Field.Content>
	<Switch id="switch-terms" aria-invalid aria-describedby="switch-terms-description" />
</Field.Field>
