<script lang="ts">
	import { Radio as RadioPrimitive } from "@ui-sdk/svelte/radio";
	import { RadioIndicator } from "@ui-sdk/svelte/radio";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof RadioPrimitive> = $props();
</script>

<RadioPrimitive
	data-slot="radio-group-item"
	class={cn(
		"cn-radio-group-item group/radio-group-item peer relative aspect-square shrink-0 border outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	{...restProps}
>
	<RadioIndicator data-slot="radio-group-indicator" class="cn-radio-group-indicator">
		<span class="cn-radio-group-indicator-icon"></span>
	</RadioIndicator>
</RadioPrimitive>
