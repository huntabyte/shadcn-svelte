<script lang="ts">
	import { ComboboxTrigger as Primitive } from "@ui-sdk/svelte/combobox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import { useComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof Primitive> = $props();
	const combobox = useComboboxAnchor();
</script>

<Primitive
	class={cn("cn-combobox-trigger", className)}
	aria-label={content || props.render ? undefined : "Toggle options"}
	{...props}
	{@attach combobox?.trigger}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<IconPlaceholder
			lucide="ChevronDownIcon"
			tabler="IconChevronDown"
			hugeicons="ArrowDown01Icon"
			phosphor="CaretDownIcon"
			remixicon="RiArrowDownSLine"
			class="cn-combobox-trigger-icon pointer-events-none"
		/>
	{/snippet}
</Primitive>
