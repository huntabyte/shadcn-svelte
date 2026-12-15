<script lang="ts">
	import { ComboboxChips as Primitive } from "@ui-sdk/svelte/combobox";
	import { cn } from "$lib/utils.js";
	import { useComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		ref = $bindable(null),
		...props
	}: ComponentProps<typeof Primitive> & { ref?: HTMLDivElement | null } = $props();
	const combobox = useComboboxAnchor();
</script>

<Primitive class={cn("cn-combobox-chips", className)} {...props} {@attach combobox?.control}>
	{#snippet render({ props: chipProps, state, children })}
		<div bind:this={ref} {...chipProps}>{@render children?.(state)}</div>
	{/snippet}
</Primitive>
