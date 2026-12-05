<script lang="ts">
	import { AlertDialogClose as Primitive } from "@ui-sdk/svelte/alert-dialog";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		variant = "outline",
		size = "default",
		...props
	}: ComponentProps<typeof Primitive> & {
		variant?: ComponentProps<typeof Button>["variant"];
		size?: ComponentProps<typeof Button>["size"];
	} = $props();
</script>

<Primitive class={cn("cn-alert-dialog-cancel", className)} {...props}>
	{#snippet render({
		props: buttonProps,
		state,
	}: Parameters<NonNullable<ComponentProps<typeof Primitive>["render"]>>[0])}
		<Button {...buttonProps} {variant} {size}>{@render content?.(state)}</Button>
	{/snippet}
</Primitive>
