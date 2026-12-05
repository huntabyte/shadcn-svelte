<script lang="ts">
	import * as Checkbox from "$lib/registry/bases/bits-ui/ui/checkbox/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Disabled">
	<Field.Field orientation="horizontal">
		<Checkbox.Root id="toggle" disabled />
		<Field.Label for="toggle">Enable notifications</Field.Label>
	</Field.Field>
</Example>
