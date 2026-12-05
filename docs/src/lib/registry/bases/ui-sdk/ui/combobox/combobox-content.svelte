<script lang="ts">
	import { ComboboxContent as Primitive } from "@ui-sdk/svelte/combobox";
	import { cn } from "$lib/utils.js";
	import { useComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		side = "bottom",
		sideOffset = 6,
		align = "start",
		alignOffset = 0,
		anchor,
		...props
	}: ComponentProps<typeof Primitive> = $props();
	const combobox = useComboboxAnchor();
	const resolvedAnchor = $derived(anchor ?? combobox?.fallback());
</script>

<Primitive
	{side}
	{sideOffset}
	{align}
	{alignOffset}
	anchor={resolvedAnchor}
	data-chips={Boolean(anchor)}
	class={cn(
		"cn-combobox-content cn-menu-target cn-menu-translucent group/combobox-content relative isolate z-50 flex max-h-[min(--spacing(72),var(--available-height,100dvh))] w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) flex-col transition-none data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:shrink-0 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
	{@attach combobox?.popup}
/>
