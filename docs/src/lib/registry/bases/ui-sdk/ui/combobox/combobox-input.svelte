<script lang="ts">
	import { ComboboxInput, ComboboxTrigger } from "@ui-sdk/svelte/combobox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import {
		InputGroup,
		InputGroupAddon,
		InputGroupButton,
	} from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { cn } from "$lib/utils.js";
	import Clear from "./combobox-clear.svelte";
	import { useComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps, Snippet } from "svelte";
	import type { HTMLInputAttributes } from "svelte/elements";
	let {
		class: className,
		render,
		children,
		disabled = false,
		showTrigger = true,
		showClear = false,
		...props
	}: Omit<ComponentProps<typeof ComboboxInput>, "children"> & {
		children?: Snippet;
		class?: HTMLInputAttributes["class"];
		disabled?: boolean;
		render?: ComponentProps<typeof ComboboxInput>["render"];
		showTrigger?: boolean;
		showClear?: boolean;
	} = $props();
	const combobox = useComboboxAnchor();
</script>

{#snippet control({
	props: attributes,
}: Parameters<NonNullable<ComponentProps<typeof ComboboxInput>["render"]>>[0])}
	<input {...attributes} data-slot="input-group-control" />
{/snippet}

<InputGroup class={cn("cn-combobox-input w-auto", className)}>
	<ComboboxInput
		{disabled}
		render={render ?? control}
		class={cn(
			"cn-input cn-input-group-input w-full min-w-0 flex-1 outline-none placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50"
		)}
		{...props}
		{@attach combobox?.control}
	/>
	{#if showTrigger || showClear}
		<InputGroupAddon align="inline-end">
			{#if showTrigger}
				<ComboboxTrigger
					class="cn-combobox-trigger group-has-data-[slot=combobox-clear]/input-group:hidden data-pressed:bg-transparent"
					{disabled}
					aria-label="Toggle options"
				>
					{#snippet render({ props: buttonProps })}
						<InputGroupButton {...buttonProps} size="icon-xs" variant="ghost">
							<IconPlaceholder
								lucide="ChevronDownIcon"
								tabler="IconChevronDown"
								hugeicons="ArrowDown01Icon"
								phosphor="CaretDownIcon"
								remixicon="RiArrowDownSLine"
								class="cn-combobox-trigger-icon pointer-events-none"
							/>
						</InputGroupButton>
					{/snippet}
				</ComboboxTrigger>
			{/if}
			{#if showClear}<Clear {disabled} aria-label="Clear selection" />{/if}
		</InputGroupAddon>
	{/if}
	{@render children?.()}
</InputGroup>
