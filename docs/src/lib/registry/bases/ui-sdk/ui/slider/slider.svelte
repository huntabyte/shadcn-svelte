<script lang="ts">
	import { Slider as Primitive } from "@ui-sdk/svelte/slider";
	import { SliderControl, SliderTrack, SliderThumb, SliderIndicator } from "@ui-sdk/svelte/slider";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		defaultValue,
		min = 0,
		max = 100,
		value = $bindable(),
		class: className,
		thumbLabels,
		"aria-label": ariaLabel,
		"aria-labelledby": ariaLabelledBy,
		"aria-describedby": ariaDescribedBy,
		...props
	}: ComponentProps<typeof Primitive> & {
		thumbLabels?: readonly string[];
	} = $props();
	const thumbCount = $derived(
		Array.isArray(value) ? value.length : Array.isArray(defaultValue) ? defaultValue.length : 1
	);
</script>

<Primitive
	{...props}
	{defaultValue}
	{min}
	{max}
	aria-label={thumbCount > 1 ? ariaLabel : undefined}
	aria-labelledby={thumbCount > 1 ? ariaLabelledBy : undefined}
	aria-describedby={thumbCount > 1 ? ariaDescribedBy : undefined}
	class={cn("data-horizontal:w-full data-vertical:h-full", className)}
	bind:value
>
	<SliderControl
		class="cn-slider relative flex w-full touch-none items-center select-none data-disabled:opacity-50 data-vertical:h-full data-vertical:w-auto data-vertical:flex-col"
	>
		<SliderTrack class="cn-slider-track relative grow overflow-hidden select-none">
			<SliderIndicator
				class="cn-slider-range select-none data-horizontal:h-full data-vertical:w-full"
			/>
		</SliderTrack>
		{#each Array(thumbCount) as _, index (index)}
			<SliderThumb
				{index}
				aria-label={thumbLabels?.[index] ?? (thumbCount === 1 ? ariaLabel : undefined)}
				aria-labelledby={thumbCount === 1 ? ariaLabelledBy : undefined}
				aria-describedby={thumbCount === 1 ? ariaDescribedBy : undefined}
				class="cn-slider-thumb block shrink-0 select-none disabled:pointer-events-none disabled:opacity-50"
			/>
		{/each}
	</SliderControl>
</Primitive>
