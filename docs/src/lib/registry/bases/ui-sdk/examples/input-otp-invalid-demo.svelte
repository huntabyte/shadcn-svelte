<script lang="ts">
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";

	let value = $state("000000");
</script>

<InputOTP.Root
	maxLength={6}
	bind:value
	aria-invalid="true"
	aria-describedby="otp-error"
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
