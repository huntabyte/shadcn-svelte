<script lang="ts">
	import { SelectTrigger as Primitive } from "@ui-sdk/svelte/select";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		size = "default",
		...props
	}: ComponentProps<typeof Primitive> & { size?: "sm" | "default" } = $props();
</script>

<Primitive
	data-size={size}
	class={cn(
		"cn-select-trigger flex w-fit items-center justify-between whitespace-nowrap outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<IconPlaceholder
			lucide="ChevronDownIcon"
			tabler="IconSelector"
			hugeicons="UnfoldMoreIcon"
			phosphor="CaretDownIcon"
			remixicon="RiArrowDownSLine"
			class="cn-select-trigger-icon pointer-events-none"
		/>
	{/snippet}
</Primitive>
