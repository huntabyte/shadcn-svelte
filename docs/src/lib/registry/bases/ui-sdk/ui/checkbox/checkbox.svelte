<script lang="ts">
	import { Checkbox as Primitive } from "@ui-sdk/svelte/checkbox";
	import { CheckboxIndicator } from "@ui-sdk/svelte/checkbox";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		children: content,
		checked = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{...props}
	class={cn(
		"cn-checkbox peer relative shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	bind:checked
>
	{#snippet children(state)}
		<CheckboxIndicator
			class="cn-checkbox-indicator grid place-content-center text-current transition-none"
		>
			{#if content}
				{@render content(state)}
			{:else}
				<IconPlaceholder
					lucide="CheckIcon"
					tabler="IconCheck"
					hugeicons="Tick02Icon"
					phosphor="CheckIcon"
					remixicon="RiCheckLine"
				/>
			{/if}
		</CheckboxIndicator>
	{/snippet}
</Primitive>
