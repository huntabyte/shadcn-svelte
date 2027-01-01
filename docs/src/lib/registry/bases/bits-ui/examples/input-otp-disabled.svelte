<script lang="ts">
	import * as InputOTP from "$lib/registry/bases/bits-ui/ui/input-otp/index.js";
</script>

<InputOTP.Root id="disabled" maxlength={6} disabled value="123456">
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
