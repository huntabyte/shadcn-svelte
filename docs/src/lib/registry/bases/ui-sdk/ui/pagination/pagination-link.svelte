<script lang="ts">
	import { PaginationLink } from "@ui-sdk/svelte/pagination";
	import { buttonVariants, type ButtonSize } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		size = "icon",
		...props
	}: ComponentProps<typeof PaginationLink> & { size?: ButtonSize } = $props();
</script>

<PaginationLink data-slot="pagination-link" {...props}>
	{#snippet render({ props, state, children })}
		{@const classNameForPage = cn(
			buttonVariants({ size, variant: state.current ? "outline" : "ghost" }),
			"cn-pagination-link",
			className
		)}
		{#if props.href}
			<a {...props} data-active={state.current} data-size={size} class={classNameForPage}>
				{@render children?.(state)}
			</a>
		{:else}
			<button {...props} data-active={state.current} data-size={size} class={classNameForPage}>
				{@render children?.(state)}
			</button>
		{/if}
	{/snippet}
</PaginationLink>
