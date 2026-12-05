<script lang="ts">
	import { DialogContent as Primitive } from "@ui-sdk/svelte/dialog";
	import { DialogClose } from "@ui-sdk/svelte/dialog";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import Overlay from "./dialog-overlay.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		showCloseButton = true,
		...props
	}: ComponentProps<typeof Primitive> & { showCloseButton?: boolean } = $props();
</script>

<Overlay />
<Primitive
	class={cn(
		"cn-dialog-content fixed top-1/2 left-1/2 w-full -translate-x-1/2 -translate-y-1/2 outline-none data-closed:fill-mode-forwards",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}

		{#if showCloseButton}
			<DialogClose>
				{#snippet render({
					props,
				}: Parameters<NonNullable<ComponentProps<typeof DialogClose>["render"]>>[0])}
					<Button {...props} variant="ghost" class="cn-dialog-close" size="icon-sm">
						<IconPlaceholder
							lucide="XIcon"
							tabler="IconX"
							hugeicons="Cancel01Icon"
							phosphor="XIcon"
							remixicon="RiCloseLine"
						/>
						<span class="sr-only">Close</span>
					</Button>
				{/snippet}
			</DialogClose>
		{/if}
	{/snippet}
</Primitive>
