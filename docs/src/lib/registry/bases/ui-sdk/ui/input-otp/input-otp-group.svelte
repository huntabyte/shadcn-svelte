<script lang="ts">
	import { OTPInputGroup as OTPInputGroupPrimitive } from "@ui-sdk/svelte/otp-input";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof OTPInputGroupPrimitive> = $props();
</script>

<OTPInputGroupPrimitive
	data-slot="input-otp-group"
	class={cn("cn-input-otp-group flex items-center", className)}
	{...restProps}
/>
