<script lang="ts">
	import { ComboboxChips as Primitive } from "@ui-sdk/svelte/combobox";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		ref = $bindable(null),
		...props
	}: ComponentProps<typeof Primitive> & { ref?: HTMLDivElement | null } = $props();
</script>

<Primitive class={cn("cn-combobox-chips", className)} {...props}>
	{#snippet render({ props: chipProps, state, children })}
		<div bind:this={ref} {...chipProps}>{@render children?.(state)}</div>
	{/snippet}
</Primitive>
