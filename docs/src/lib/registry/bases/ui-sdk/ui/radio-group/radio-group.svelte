<script lang="ts">
	import { RadioGroup as RadioGroupPrimitive } from "@ui-sdk/svelte/radio";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		value = $bindable(),
		...restProps
	}: ComponentProps<typeof RadioGroupPrimitive> = $props();
</script>

<RadioGroupPrimitive
	data-slot="radio-group"
	bind:value
	class={cn("cn-radio-group w-full", className)}
	{...restProps}
/>
