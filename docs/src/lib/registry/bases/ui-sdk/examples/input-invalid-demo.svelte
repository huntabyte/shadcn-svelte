<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";

	const id = $props.id();
</script>

<Field.Field data-invalid>
	<Field.Label for={id}>Invalid Input</Field.Label>
	<Input {id} placeholder="Error" aria-invalid="true" aria-describedby="{id}-error" />
	<Field.Error id="{id}-error">This field contains validation errors.</Field.Error>
</Field.Field>
