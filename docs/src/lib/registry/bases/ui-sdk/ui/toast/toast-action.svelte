<script lang="ts">
	import { ToastAction as Primitive } from "@ui-sdk/svelte/toast";
	import { cn } from "$lib/utils.js";
	import { Button } from "../button/index.js";
	import type { ComponentProps } from "svelte";

	type Props = ComponentProps<typeof Primitive>;
	let { class: className, render, ...props }: Props = $props();
</script>

{#snippet button({ props, state, children }: Parameters<NonNullable<Props["render"]>>[0])}
	<Button
		{...props}
		href={typeof props.href === "string" ? props.href : undefined}
		variant="outline"
		size="sm"
	>
		{@render children?.(state)}
	</Button>
{/snippet}

<Primitive class={cn("shrink-0", className)} render={render ?? button} {...props} />
