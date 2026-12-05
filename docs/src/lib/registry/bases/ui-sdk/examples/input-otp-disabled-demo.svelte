<script lang="ts">
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";
</script>

<InputOTP.Root aria-label="Verification code" maxLength={6} disabled value="123456">
	<InputOTP.Group>
		{#each [0, 1, 2] as index (index)}
			<InputOTP.Slot {index} />
		{/each}
	</InputOTP.Group>
	<InputOTP.Separator />
	<InputOTP.Group>
		{#each [3, 4, 5] as index (index)}
			<InputOTP.Slot {index} />
		{/each}
	</InputOTP.Group>
</InputOTP.Root>
