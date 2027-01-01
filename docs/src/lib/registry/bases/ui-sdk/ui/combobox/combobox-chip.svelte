<script lang="ts">
	import { ComboboxChip as Primitive } from "@ui-sdk/svelte/combobox";
	import { ComboboxChipRemove } from "@ui-sdk/svelte/combobox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		showRemove = true,
		removeLabel,
		...props
	}: ComponentProps<typeof Primitive> & { showRemove?: boolean; removeLabel?: string } = $props();
</script>

<Primitive
	class={cn(
		"cn-combobox-chip has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		{#if showRemove}
			<ComboboxChipRemove
				class="cn-combobox-chip-remove"
				aria-label={removeLabel ?? (state.label ? `Remove ${state.label}` : "Remove")}
			>
				{#snippet render({
					props: buttonProps,
				}: Parameters<NonNullable<ComponentProps<typeof ComboboxChipRemove>["render"]>>[0])}
					<Button {...buttonProps} variant="ghost" size="icon-xs">
						<IconPlaceholder
							lucide="XIcon"
							tabler="IconX"
							hugeicons="Cancel01Icon"
							phosphor="XIcon"
							remixicon="RiCloseLine"
							class="cn-combobox-chip-indicator-icon pointer-events-none"
						/>
					</Button>
				{/snippet}
			</ComboboxChipRemove>
		{/if}
	{/snippet}
</Primitive>
