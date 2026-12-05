<script lang="ts">
	import { REGEXP_ONLY_DIGITS } from "bits-ui";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputOTP from "$lib/registry/bases/bits-ui/ui/input-otp/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="4 Digits">
	<Field.Field>
		<Field.Label for="four-digits">4 Digits</Field.Label>
		<Field.Description>Common pattern for PIN codes.</Field.Description>
		<InputOTP.Root id="four-digits" maxlength={4} pattern={REGEXP_ONLY_DIGITS}>
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
	</Field.Field>
</Example>
