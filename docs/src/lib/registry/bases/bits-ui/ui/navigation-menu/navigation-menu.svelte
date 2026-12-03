<script lang="ts">
	import { NavigationMenu as NavigationMenuPrimitive } from "bits-ui";
	import {
		useDirection,
		type Direction,
	} from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";
	import { cn } from "$lib/utils.js";
	import NavigationMenuViewport from "./navigation-menu-viewport.svelte";

	let {
		ref = $bindable(null),
		dir,
		class: className,
		viewport = true,
		children,
		...restProps
	}: NavigationMenuPrimitive.RootProps & {
		viewport?: boolean;
	} = $props();

	const direction = useDirection(
		() => ref?.parentElement,
		() => dir
	);
</script>

<NavigationMenuPrimitive.Root
	bind:ref
	dir={direction() as Direction | undefined}
	data-slot="navigation-menu"
	data-viewport={viewport}
	class={cn(
		"cn-navigation-menu group/navigation-menu relative flex max-w-max flex-1 items-center justify-center",
		className
	)}
	{...restProps}
>
	{@render children?.()}
	{#if viewport}
		<NavigationMenuViewport />
	{/if}
</NavigationMenuPrimitive.Root>
