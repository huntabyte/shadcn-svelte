<script lang="ts">
	import { OTPInput as OTPInputPrimitive } from "@ui-sdk/svelte/otp-input";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		containerClassName,
		value = $bindable(),
		...restProps
	}: ComponentProps<typeof OTPInputPrimitive> & { containerClassName?: string } = $props();
</script>

<OTPInputPrimitive
	data-slot="input-otp"
	bind:value
	class={cn(
		"cn-input-otp flex items-center has-disabled:opacity-50 data-disabled:cursor-not-allowed data-disabled:opacity-50",
		containerClassName,
		className
	)}
	{...restProps}
/>
