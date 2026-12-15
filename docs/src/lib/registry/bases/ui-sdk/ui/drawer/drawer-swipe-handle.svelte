<script lang="ts">
	import { DrawerHandle as Primitive } from "@ui-sdk/svelte/drawer";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	aria-label="Resize"
	class={cn(
		"cn-drawer-swipe-handle relative z-10 flex shrink-0 cursor-grab group-data-[swipe-direction=left]/drawer-popup:order-last group-data-[swipe-direction=up]/drawer-popup:order-last active:cursor-grabbing",
		className
	)}
	{...props}
/>
