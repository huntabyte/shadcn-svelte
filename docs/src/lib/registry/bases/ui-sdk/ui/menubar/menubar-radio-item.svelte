<script lang="ts">
	import { MenuRadioItem as Primitive } from "@ui-sdk/svelte/menu";
	import { MenuItemIndicator } from "@ui-sdk/svelte/menu";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		inset,
		...props
	}: ComponentProps<typeof Primitive> & { inset?: boolean } = $props();
</script>

<Primitive
	data-inset={inset ? "" : undefined}
	class={cn(
		"cn-menubar-radio-item relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		<span
			class="cn-menubar-radio-item-indicator pointer-events-none absolute flex items-center justify-center"
			><MenuItemIndicator
				><IconPlaceholder
					lucide="CheckIcon"
					tabler="IconCheck"
					hugeicons="Tick02Icon"
					phosphor="CheckIcon"
					remixicon="RiCheckLine"
				/></MenuItemIndicator
			></span
		>
		{@render content?.(state)}
	{/snippet}
</Primitive>
