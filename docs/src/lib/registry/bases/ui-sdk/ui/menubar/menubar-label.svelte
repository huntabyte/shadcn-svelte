<script lang="ts">
	import { MenuGroupLabel as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		inset,
		...props
	}: ComponentProps<typeof Primitive> & { inset?: boolean } = $props();
</script>

<Primitive
	data-inset={inset ? "" : undefined}
	class={cn("cn-dropdown-menu-label cn-menubar-label", className)}
	{...props}
/>
