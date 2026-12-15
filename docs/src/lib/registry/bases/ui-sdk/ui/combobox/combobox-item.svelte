<script lang="ts">
	import { ComboboxItem as Primitive } from "@ui-sdk/svelte/combobox";
	import { ComboboxItemIndicator } from "@ui-sdk/svelte/combobox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn(
		"cn-combobox-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<ComboboxItemIndicator class="cn-combobox-item-indicator">
			<IconPlaceholder
				lucide="CheckIcon"
				tabler="IconCheck"
				hugeicons="Tick02Icon"
				phosphor="CheckIcon"
				remixicon="RiCheckLine"
				class="cn-combobox-item-indicator-icon pointer-events-none"
			/>
		</ComboboxItemIndicator>
	{/snippet}
</Primitive>
