<script lang="ts">
	import * as InputOtp from "$lib/registry/bases/ui-sdk/ui/input-otp/index.js";
</script>

<div dir="rtl" class="w-full">
	<InputOtp.Root maxLength={6} aria-label="Verification code">
		<InputOtp.Group>
			{#each Array.from({ length: 6 }, (_, index) => index) as index (index)}
				<InputOtp.Slot {index} />
			{/each}
		</InputOtp.Group>
	</InputOtp.Root>
</div>
