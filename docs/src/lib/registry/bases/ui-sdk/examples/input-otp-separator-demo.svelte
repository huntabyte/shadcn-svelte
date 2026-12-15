<script lang="ts">
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";
</script>

<InputOTP.Root aria-label="Verification code" maxLength={6}>
	<InputOTP.Group>
		{#each [0, 1] as index (index)}
			<InputOTP.Slot {index} />
		{/each}
	</InputOTP.Group>
	<InputOTP.Separator />
	<InputOTP.Group>
		{#each [2, 3] as index (index)}
			<InputOTP.Slot {index} />
		{/each}
	</InputOTP.Group>
	<InputOTP.Separator />
	<InputOTP.Group>
		{#each [4, 5] as index (index)}
			<InputOTP.Slot {index} />
		{/each}
	</InputOTP.Group>
</InputOTP.Root>
