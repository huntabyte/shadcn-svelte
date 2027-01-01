<script lang="ts">
	import { SelectItem as Primitive } from "@ui-sdk/svelte/select";
	import { SelectItemIndicator, SelectItemText } from "@ui-sdk/svelte/select";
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
		"cn-select-item relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{#if content}
			<SelectItemText class="cn-select-item-text shrink-0 whitespace-nowrap"
				>{@render content(state)}</SelectItemText
			>
		{:else}
			<SelectItemText class="cn-select-item-text shrink-0 whitespace-nowrap" />
		{/if}
		<SelectItemIndicator class="cn-select-item-indicator">
			<IconPlaceholder
				lucide="CheckIcon"
				tabler="IconCheck"
				hugeicons="Tick02Icon"
				phosphor="CheckIcon"
				remixicon="RiCheckLine"
				class="cn-select-item-indicator-icon pointer-events-none"
			/>
		</SelectItemIndicator>
	{/snippet}
</Primitive>
