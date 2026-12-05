<script lang="ts">
	import * as Alert from "$lib/registry/bases/bits-ui/ui/alert/index.js";
	import { cn } from "$lib/utils.js";
	import type { Component, ComponentProps } from "svelte";

	let {
		children,
		class: className,
		icon: Icon,
		title,
		variant = "default",
		...restProps
	}: Omit<ComponentProps<typeof Alert.Root>, "variant"> & {
		icon?: Component;
		variant?: "default" | "info" | "warning";
	} = $props();
</script>

<Alert.Root
	data-variant={variant}
	class={cn(
		"not-typeset mt-6 w-auto rounded-2xl border-surface bg-surface text-surface-foreground md:-mx-1 **:[a]:font-medium **:[a]:underline **:[a]:decoration-current/30 **:[a]:hover:decoration-current **:[code]:border",
		className
	)}
	{...restProps}
>
	{#if Icon}
		<Icon />
	{/if}
	{#if title}
		<Alert.Title>{title}</Alert.Title>
	{/if}
	<Alert.Description class="text-card-foreground/80">
		{@render children?.()}
	</Alert.Description>
</Alert.Root>
