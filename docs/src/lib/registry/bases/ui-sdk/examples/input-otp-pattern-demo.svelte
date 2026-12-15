<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";
</script>

<Field.Field class="w-fit">
	<Field.Label for="digits-only">Digits Only</Field.Label>
	<InputOTP.Root id="digits-only" maxLength={6} pattern="digits">
		<InputOTP.Group>
			{#each [0, 1, 2, 3, 4, 5] as index (index)}
				<InputOTP.Slot {index} />
			{/each}
		</InputOTP.Group>
	</InputOTP.Root>
</Field.Field>
