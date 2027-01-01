<script lang="ts">
	import { OTPInputSeparator as OTPInputSeparatorPrimitive } from "@ui-sdk/svelte/otp-input";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof OTPInputSeparatorPrimitive> =
		$props();
</script>

<OTPInputSeparatorPrimitive
	data-slot="input-otp-separator"
	class={cn("cn-input-otp-separator flex items-center", className)}
	{...restProps}
>
	<IconPlaceholder
		lucide="MinusIcon"
		tabler="IconMinus"
		hugeicons="MinusSignIcon"
		phosphor="MinusIcon"
		remixicon="RiSubtractLine"
	/>
</OTPInputSeparatorPrimitive>
