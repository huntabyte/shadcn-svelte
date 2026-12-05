<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Input">
	<Field.Field>
		<Label for="label-demo-username">Username</Label>
		<Input id="label-demo-username" placeholder="Username" />
	</Field.Field>
</Example>
