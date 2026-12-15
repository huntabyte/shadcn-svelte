<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Switch } from "$lib/registry/bases/ui-sdk/ui/switch/index.js";
</script>

<Field.Field orientation="horizontal" class="max-w-sm">
	<Field.Content>
		<Field.Label for="switch-focus-mode">Share across devices</Field.Label>
		<Field.Description id="switch-focus-mode-description">
			Focus is shared across devices, and turns off when you leave the app.
		</Field.Description>
	</Field.Content>
	<Switch id="switch-focus-mode" aria-describedby="switch-focus-mode-description" />
</Field.Field>
