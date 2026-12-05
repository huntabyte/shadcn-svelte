<script lang="ts">
	import { Menubar as MenubarPrimitive } from "bits-ui";
	import {
		useDirection,
		type Direction,
	} from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";
	import { cn } from "$lib/utils.js";

	let {
		ref = $bindable(null),
		dir,
		class: className,
		...restProps
	}: MenubarPrimitive.RootProps = $props();

	const direction = useDirection(
		() => ref?.parentElement,
		() => dir
	);
</script>

<MenubarPrimitive.Root
	bind:ref
	dir={direction() as Direction | undefined}
	data-slot="menubar"
	class={cn("cn-menubar flex items-center", className)}
	{...restProps}
/>
