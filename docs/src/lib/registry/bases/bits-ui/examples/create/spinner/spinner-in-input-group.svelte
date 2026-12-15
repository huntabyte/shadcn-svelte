<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import { Spinner } from "$lib/registry/bases/bits-ui/ui/spinner/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="In Input Group">
	<Field.Field>
		<Field.Label for="input-group-spinner">Input Group</Field.Label>
		<InputGroup.Root>
			<InputGroup.Input id="input-group-spinner" />
			<InputGroup.Addon>
				<Spinner />
			</InputGroup.Addon>
		</InputGroup.Root>
	</Field.Field>
</Example>
