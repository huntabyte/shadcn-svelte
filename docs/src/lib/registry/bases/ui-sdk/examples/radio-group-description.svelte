<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
</script>

<RadioGroup.Root aria-label="Density" defaultValue="comfortable" class="w-fit">
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="default" id="desc-r1" aria-describedby="desc-r1-description" />
		<Field.Content>
			<Field.Label for="desc-r1">Default</Field.Label>
			<Field.Description id="desc-r1-description"
				>Standard spacing for most use cases.</Field.Description
			>
		</Field.Content>
	</Field.Field>
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="comfortable" id="desc-r2" aria-describedby="desc-r2-description" />
		<Field.Content>
			<Field.Label for="desc-r2">Comfortable</Field.Label>
			<Field.Description id="desc-r2-description">More space between elements.</Field.Description>
		</Field.Content>
	</Field.Field>
	<Field.Field orientation="horizontal">
		<RadioGroup.Item value="compact" id="desc-r3" aria-describedby="desc-r3-description" />
		<Field.Content>
			<Field.Label for="desc-r3">Compact</Field.Label>
			<Field.Description id="desc-r3-description"
				>Minimal spacing for dense layouts.</Field.Description
			>
		</Field.Content>
	</Field.Field>
</RadioGroup.Root>
