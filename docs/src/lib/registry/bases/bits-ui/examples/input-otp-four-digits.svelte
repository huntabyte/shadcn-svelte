<script lang="ts">
	import { REGEXP_ONLY_DIGITS } from "bits-ui";
	import * as InputOTP from "$lib/registry/bases/bits-ui/ui/input-otp/index.js";
</script>

<InputOTP.Root maxlength={4} pattern={REGEXP_ONLY_DIGITS}>
	{#snippet children({ cells })}
		<InputOTP.Group>
			{#each cells as cell (cell)}
				<InputOTP.Slot {cell} />
			{/each}
		</InputOTP.Group>
	{/snippet}
</InputOTP.Root>
