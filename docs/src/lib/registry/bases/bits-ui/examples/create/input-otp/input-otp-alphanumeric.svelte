<script lang="ts">
	import { REGEXP_ONLY_DIGITS_AND_CHARS } from "bits-ui";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputOTP from "$lib/registry/bases/bits-ui/ui/input-otp/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Alphanumeric">
	<Field.Field>
		<Field.Label for="alphanumeric">Alphanumeric</Field.Label>
		<Field.Description>Accepts both letters and numbers.</Field.Description>
		<InputOTP.Root id="alphanumeric" maxlength={6} pattern={REGEXP_ONLY_DIGITS_AND_CHARS}>
			{#snippet children({ cells })}
				<InputOTP.Group>
					{#each cells.slice(0, 3) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
				<InputOTP.Separator />
				<InputOTP.Group>
					{#each cells.slice(3, 6) as cell (cell)}
						<InputOTP.Slot {cell} />
					{/each}
				</InputOTP.Group>
			{/snippet}
		</InputOTP.Root>
	</Field.Field>
</Example>
