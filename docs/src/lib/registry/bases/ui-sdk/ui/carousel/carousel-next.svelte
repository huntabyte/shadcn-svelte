<script lang="ts">
	import { CarouselNext } from "@ui-sdk/svelte/carousel";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		Button,
		type ButtonSize,
		type ButtonVariant,
	} from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		size = "icon-sm",
		variant = "outline",
		...props
	}: ComponentProps<typeof CarouselNext> & {
		variant?: ButtonVariant;
		size?: ButtonSize;
	} = $props();
</script>

<CarouselNext
	data-slot="carousel-next"
	class={cn(
		"cn-carousel-next absolute touch-manipulation group-data-horizontal/carousel:inset-y-0 group-data-horizontal/carousel:-end-12 group-data-horizontal/carousel:my-auto group-data-vertical/carousel:-bottom-12 group-data-vertical/carousel:left-1/2 group-data-vertical/carousel:-translate-x-1/2 group-data-vertical/carousel:rotate-90 data-disabled:pointer-events-none data-disabled:opacity-50",
		className
	)}
	{...props}
>
	{#snippet render({ props })}
		<Button {...props} {variant} {size}>
			<IconPlaceholder
				lucide="ChevronRightIcon"
				tabler="IconChevronRight"
				hugeicons="ArrowRight01Icon"
				phosphor="CaretRightIcon"
				remixicon="RiArrowRightSLine"
				class="group-data-horizontal/carousel:rtl:rotate-180"
			/>
			<span class="sr-only">Next slide</span>
		</Button>
	{/snippet}
</CarouselNext>
