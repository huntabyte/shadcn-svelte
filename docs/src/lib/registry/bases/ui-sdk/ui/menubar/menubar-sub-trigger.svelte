<script lang="ts">
	import { MenuSubTrigger as Primitive } from "@ui-sdk/svelte/menu";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		inset,
		...props
	}: ComponentProps<typeof Primitive> & { inset?: boolean } = $props();
</script>

<Primitive
	data-inset={inset ? "" : undefined}
	class={cn(
		"cn-dropdown-menu-sub-trigger cn-menubar-sub-trigger flex cursor-default items-center outline-hidden select-none data-open:bg-accent data-open:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
>
	{#snippet children(
		state: Parameters<NonNullable<ComponentProps<typeof Primitive>["children"]>>[0]
	)}
		{@render content?.(state)}
		<IconPlaceholder
			lucide="ChevronRightIcon"
			tabler="IconChevronRight"
			hugeicons="ArrowRight01Icon"
			phosphor="CaretRightIcon"
			remixicon="RiArrowRightSLine"
			class="ms-auto rtl:rotate-180"
		/>
	{/snippet}
</Primitive>
