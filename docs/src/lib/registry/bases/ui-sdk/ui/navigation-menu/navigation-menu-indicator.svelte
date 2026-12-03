<script lang="ts">
	import { NavigationMenuIndicator as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn(
		"cn-navigation-menu-indicator top-full z-1 flex h-1.5 items-end justify-center overflow-hidden",
		className
	)}
	{...props}
>
	<div class="cn-navigation-menu-indicator-arrow relative top-[60%] h-2 w-2 rotate-45"></div>
</Primitive>
