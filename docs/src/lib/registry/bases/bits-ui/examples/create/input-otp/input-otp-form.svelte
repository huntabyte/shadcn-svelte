<script lang="ts">
	import * as Button from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import * as Card from "$lib/registry/bases/bits-ui/ui/card/index.js";
	import * as Field from "$lib/registry/bases/bits-ui/ui/field/index.js";
	import * as InputOTP from "$lib/registry/bases/bits-ui/ui/input-otp/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Form">
	<Card.Root class="mx-auto max-w-md">
		<Card.Header>
			<Card.Title>Verify your login</Card.Title>
			<Card.Description>
				Enter the verification code we sent to your email address:
				<span class="font-medium">m@example.com</span>.
			</Card.Description>
		</Card.Header>
		<Card.Content>
			<form>
				<Field.Field>
					<div class="flex items-center justify-between">
						<Field.Label for="otp-verification">Verification code</Field.Label>
						<Button.Root variant="outline" size="xs">
							<IconPlaceholder
								lucide="RefreshCwIcon"
								hugeicons="RefreshIcon"
								tabler="IconRefresh"
								phosphor="ArrowClockwiseIcon"
								remixicon="RiRefreshLine"
								data-icon="inline-start"
							/>
							Resend Code
						</Button.Root>
					</div>
					<InputOTP.Root maxlength={6} id="otp-verification" required>
						{#snippet children({ cells })}
							<InputOTP.Group
								class="*:data-[slot=input-otp-slot]:text-xl style-vega:*:data-[slot=input-otp-slot]:h-16 style-vega:*:data-[slot=input-otp-slot]:w-12 style-nova:*:data-[slot=input-otp-slot]:h-12 style-nova:*:data-[slot=input-otp-slot]:w-11 style-lyra:*:data-[slot=input-otp-slot]:h-12 style-lyra:*:data-[slot=input-otp-slot]:w-11 style-maia:*:data-[slot=input-otp-slot]:h-16 style-maia:*:data-[slot=input-otp-slot]:w-12 style-mira:*:data-[slot=input-otp-slot]:h-12 style-mira:*:data-[slot=input-otp-slot]:w-11"
							>
								{#each cells.slice(0, 3) as cell (cell)}
									<InputOTP.Slot {cell} />
								{/each}
							</InputOTP.Group>
							<InputOTP.Separator />
							<InputOTP.Group
								class="*:data-[slot=input-otp-slot]:text-xl style-vega:*:data-[slot=input-otp-slot]:h-16 style-vega:*:data-[slot=input-otp-slot]:w-12 style-nova:*:data-[slot=input-otp-slot]:h-12 style-nova:*:data-[slot=input-otp-slot]:w-11 style-lyra:*:data-[slot=input-otp-slot]:h-12 style-lyra:*:data-[slot=input-otp-slot]:w-11 style-maia:*:data-[slot=input-otp-slot]:h-16 style-maia:*:data-[slot=input-otp-slot]:w-12 style-mira:*:data-[slot=input-otp-slot]:h-12 style-mira:*:data-[slot=input-otp-slot]:w-11"
							>
								{#each cells.slice(3, 6) as cell (cell)}
									<InputOTP.Slot {cell} />
								{/each}
							</InputOTP.Group>
						{/snippet}
					</InputOTP.Root>
					<Field.Description>
						<a href="#/">I no longer have access to this email address.</a>
					</Field.Description>
				</Field.Field>
			</form>
		</Card.Content>
		<Card.Footer class="flex-col gap-2">
			<Button.Root type="submit" class="w-full">Verify</Button.Root>
			<div class="text-sm text-muted-foreground">
				Having trouble signing in?
				<a href="#/" class="underline underline-offset-4 transition-colors hover:text-primary">
					Contact support
				</a>
			</div>
		</Card.Footer>
	</Card.Root>
</Example>
