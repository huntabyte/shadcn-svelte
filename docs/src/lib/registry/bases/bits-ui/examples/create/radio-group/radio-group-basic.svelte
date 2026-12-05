<script lang="ts">
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/bases/bits-ui/ui/radio-group/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Basic">
	<RadioGroup.Root value="comfortable">
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="default" id="r1" />
			<Field.Label for="r1" class="font-normal">Default</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="comfortable" id="r2" />
			<Field.Label for="r2" class="font-normal">Comfortable</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal">
			<RadioGroup.Item value="compact" id="r3" />
			<Field.Label for="r3" class="font-normal">Compact</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Example>
