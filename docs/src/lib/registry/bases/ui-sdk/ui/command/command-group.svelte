<script lang="ts">
	import { CommandGroup as Primitive } from "@ui-sdk/svelte/command";
	import { CommandGroupLabel } from "@ui-sdk/svelte/command";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps, Snippet } from "svelte";

	let {
		class: className,
		children: content,
		heading,
		...props
	}: ComponentProps<typeof Primitive> & { heading?: string | Snippet } = $props();
</script>

<Primitive class={cn("cn-command-group", className)} {...props}>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{#if heading}
			<CommandGroupLabel cmdk-group-heading="">
				{#if typeof heading === "string"}{heading}{:else}{@render heading()}{/if}
			</CommandGroupLabel>
		{/if}
		{@render content?.(state)}
	{/snippet}
</Primitive>
