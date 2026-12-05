<script lang="ts">
	import { MenuCheckboxItem as Primitive } from "@ui-sdk/svelte/menu";
	import { MenuItemIndicator } from "@ui-sdk/svelte/menu";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		inset,
		checked = $bindable(),
		value,
		...props
	}: ComponentProps<typeof Primitive> & { inset?: boolean; value?: string } = $props();
	const generatedId = $props.id();
</script>

<Primitive
	data-inset={inset ? "" : undefined}
	value={value ?? generatedId}
	class={cn(
		"cn-menubar-checkbox-item relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
	bind:checked
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		<span
			class="cn-menubar-checkbox-item-indicator pointer-events-none absolute flex items-center justify-center"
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
