<script lang="ts">
	import { ComboboxClear as Primitive } from "@ui-sdk/svelte/combobox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { InputGroupButton } from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-combobox-clear", className)} aria-label="Clear selection" {...props}>
	{#snippet render({
		props: buttonProps,
	}: Parameters<NonNullable<ComponentProps<typeof Primitive>["render"]>>[0])}
		<InputGroupButton {...buttonProps} variant="ghost" size="icon-xs">
			<IconPlaceholder
				lucide="XIcon"
				tabler="IconX"
				hugeicons="Cancel01Icon"
				phosphor="XIcon"
				remixicon="RiCloseLine"
				class="cn-combobox-clear-icon pointer-events-none"
			/>
		</InputGroupButton>
	{/snippet}
</Primitive>
