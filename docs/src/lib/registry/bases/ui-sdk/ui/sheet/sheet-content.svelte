<script lang="ts">
	import { DialogContent as Primitive } from "@ui-sdk/svelte/dialog";
	import { DialogClose } from "@ui-sdk/svelte/dialog";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import Overlay from "./sheet-overlay.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		side = "right",
		showCloseButton = true,
		...props
	}: ComponentProps<typeof Primitive> & {
		side?: "top" | "right" | "bottom" | "left";
		showCloseButton?: boolean;
	} = $props();
</script>

<Overlay />
<Primitive
	data-side={side}
	class={cn(
		"cn-sheet-content data-ending-style:opacity-0 data-starting-style:opacity-0 data-[side=bottom]:data-ending-style:translate-y-[2.5rem] data-[side=bottom]:data-starting-style:translate-y-[2.5rem] data-[side=left]:data-ending-style:translate-x-[-2.5rem] data-[side=left]:data-starting-style:translate-x-[-2.5rem] data-[side=right]:data-ending-style:translate-x-[2.5rem] data-[side=right]:data-starting-style:translate-x-[2.5rem] data-[side=top]:data-ending-style:translate-y-[-2.5rem] data-[side=top]:data-starting-style:translate-y-[-2.5rem]",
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
					<Button {...props} variant="ghost" class="cn-sheet-close" size="icon-sm">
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
