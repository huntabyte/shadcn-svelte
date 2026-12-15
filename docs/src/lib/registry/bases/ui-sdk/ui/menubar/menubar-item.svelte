<script lang="ts">
	import { MenuItem as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		inset,
		variant = "default",
		...props
	}: ComponentProps<typeof Primitive> & {
		inset?: boolean;
		variant?: "default" | "destructive";
	} = $props();
</script>

<Primitive
	data-inset={inset ? "" : undefined}
	data-variant={variant}
	class={cn(
		"cn-dropdown-menu-item group/dropdown-menu-item cn-menubar-item group/menubar-item relative flex cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
		className
	)}
	{...props}
/>
