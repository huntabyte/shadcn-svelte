<script lang="ts">
	import { ToastClose as Primitive } from "@ui-sdk/svelte/toast";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import { Button } from "../button/index.js";
	import type { ComponentProps } from "svelte";

	type Props = ComponentProps<typeof Primitive>;
	let { class: className, children: content, render, ...props }: Props = $props();
</script>

{#snippet button({ props, state, children }: Parameters<NonNullable<Props["render"]>>[0])}
	<Button {...props} variant="ghost" size="icon-sm">
		{@render children?.(state)}
	</Button>
{/snippet}

<Primitive
	aria-label="Close toast"
	class={cn(
		"relative shrink-0 text-muted-foreground after:absolute after:-inset-2 after:content-[''] hover:text-foreground",
		className
	)}
	render={render ?? button}
	{...props}
>
	{#snippet children(state)}
		{#if content}
			{@render content(state)}
		{:else}
			<IconPlaceholder
				lucide="XIcon"
				tabler="IconX"
				hugeicons="Cancel01Icon"
				phosphor="XIcon"
				remixicon="RiCloseLine"
				aria-hidden="true"
			/>
		{/if}
	{/snippet}
</Primitive>
