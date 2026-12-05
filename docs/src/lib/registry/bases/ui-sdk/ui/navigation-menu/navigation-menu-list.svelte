<script lang="ts">
	import { NavigationMenuList as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	role="list"
	class={cn(
		"cn-navigation-menu-list group flex flex-1 list-none items-center justify-center",
		className
	)}
	{...props}
/>
