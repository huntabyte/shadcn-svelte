<script lang="ts">
	import * as Checkbox from "$lib/registry/bases/bits-ui/ui/checkbox/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Invalid">
	<Field.Field orientation="horizontal" data-invalid>
		<Checkbox.Root id="terms-3" aria-invalid />
		<Field.Label for="terms-3">Accept terms and conditions</Field.Label>
	</Field.Field>
</Example>
