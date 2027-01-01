<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";

	const errorId = $props.id();
	let value = $state("000000");
</script>

<Field.Field data-invalid>
	<InputOTP.Root
		maxLength={6}
		bind:value
		aria-invalid="true"
		aria-describedby={errorId}
		aria-label="Verification code"
	>
		<InputOTP.Group>
			{#each [0, 1] as index (index)}
				<InputOTP.Slot aria-invalid {index} />
			{/each}
		</InputOTP.Group>
		<InputOTP.Separator />
		<InputOTP.Group>
			{#each [2, 3] as index (index)}
				<InputOTP.Slot aria-invalid {index} />
			{/each}
		</InputOTP.Group>
		<InputOTP.Separator />
		<InputOTP.Group>
			{#each [4, 5] as index (index)}
				<InputOTP.Slot aria-invalid {index} />
			{/each}
		</InputOTP.Group>
	</InputOTP.Root>
	<Field.Error id={errorId}>The verification code is incorrect.</Field.Error>
</Field.Field>
