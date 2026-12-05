<script lang="ts">
	import { NavigationMenuContent as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn(
		"cn-navigation-menu-content h-full w-auto group-data-[viewport=false]/navigation-menu:transition-none **:data-[slot=navigation-menu-link]:focus:ring-0 **:data-[slot=navigation-menu-link]:focus:outline-none in-data-[slot=navigation-menu-viewport]:data-closed:absolute in-data-[slot=navigation-menu-viewport]:data-closed:start-0 in-data-[slot=navigation-menu-viewport]:data-closed:top-0",
		className
	)}
	{...props}
/>
