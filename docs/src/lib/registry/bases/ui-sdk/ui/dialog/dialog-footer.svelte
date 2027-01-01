<script lang="ts">
	import { DialogClose } from "@ui-sdk/svelte/dialog";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn, type WithElementRef } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		ref = $bindable(null),
		class: className,
		children,
		showCloseButton = false,
		...props
	}: WithElementRef<HTMLAttributes<HTMLDivElement>> & { showCloseButton?: boolean } = $props();
</script>

<div
	bind:this={ref}
	data-slot="dialog-footer"
	class={cn("cn-dialog-footer flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
	{...props}
>
	{@render children?.()}

	{#if showCloseButton}
		<DialogClose>
			{#snippet render({
				props,
			}: Parameters<NonNullable<ComponentProps<typeof DialogClose>["render"]>>[0])}
				<Button {...props} variant="outline">Close</Button>
			{/snippet}
		</DialogClose>
	{/if}
</div>
