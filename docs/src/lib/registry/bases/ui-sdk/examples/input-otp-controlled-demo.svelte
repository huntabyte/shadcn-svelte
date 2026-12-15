<script lang="ts">
	import * as InputOTP from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";

	let value = $state("");
</script>

<div class="space-y-2">
	<InputOTP.Root aria-label="Verification code" maxLength={6} bind:value>
		<InputOTP.Group>
			{#each [0, 1, 2, 3, 4, 5] as index (index)}
				<InputOTP.Slot {index} />
			{/each}
		</InputOTP.Group>
	</InputOTP.Root>
	<div class="text-center text-sm">
		{value === "" ? "Enter your one-time password." : `You entered: ${value}`}
	</div>
</div>
