<script lang="ts" module>
	import { cn } from "$lib/utils.js";

	export function navigationMenuTriggerStyle(options?: { class?: string; className?: string }) {
		return cn(
			"cn-navigation-menu-trigger group/navigation-menu-trigger inline-flex h-9 w-max items-center justify-center outline-none disabled:pointer-events-none",
			options?.class,
			options?.className
		);
	}
</script>

<script lang="ts">
	import { NavigationMenuTrigger as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn(navigationMenuTriggerStyle(), "group", className)} {...props}>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<IconPlaceholder
			lucide="ChevronDownIcon"
			tabler="IconChevronDown"
			hugeicons="ArrowDown01Icon"
			phosphor="CaretDownIcon"
			remixicon="RiArrowDownSLine"
			class="cn-navigation-menu-trigger-icon"
			aria-hidden="true"
		/>
	{/snippet}
</Primitive>
