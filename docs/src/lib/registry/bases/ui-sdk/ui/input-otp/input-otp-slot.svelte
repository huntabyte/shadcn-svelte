<script lang="ts">
	import { OTPInputSlot as OTPInputSlotPrimitive } from "@ui-sdk/svelte/otp-input";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof OTPInputSlotPrimitive> = $props();
</script>

<OTPInputSlotPrimitive
	data-slot="input-otp-slot"
	class={cn(
		"cn-input-otp-slot relative flex items-center justify-center data-[active=true]:z-10",
		className
	)}
	{...restProps}
>
	{#snippet render({ props, state })}
		<div {...props} data-active={state.active ? "true" : undefined}>
			{state.char}
			{#if state.hasFakeCaret}
				<div
					class="cn-input-otp-caret pointer-events-none absolute inset-0 flex items-center justify-center"
				>
					<div class="cn-input-otp-caret-line"></div>
				</div>
			{/if}
		</div>
	{/snippet}
</OTPInputSlotPrimitive>
