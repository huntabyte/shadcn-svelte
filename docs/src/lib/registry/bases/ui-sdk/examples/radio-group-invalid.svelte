<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
</script>

<Field.Set class="w-full max-w-xs">
	<Field.Legend variant="label">Notification Preferences</Field.Legend>
	<Field.Description>Choose how you want to receive notifications.</Field.Description>
	<RadioGroup.Root defaultValue="email">
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="email" id="invalid-email" aria-invalid />
			<Field.Label for="invalid-email" class="font-normal">Email only</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="sms" id="invalid-sms" aria-invalid />
			<Field.Label for="invalid-sms" class="font-normal">SMS only</Field.Label>
		</Field.Field>
		<Field.Field orientation="horizontal" data-invalid>
			<RadioGroup.Item value="both" id="invalid-both" aria-invalid />
			<Field.Label for="invalid-both" class="font-normal">Both Email & SMS</Field.Label>
		</Field.Field>
	</RadioGroup.Root>
</Field.Set>
