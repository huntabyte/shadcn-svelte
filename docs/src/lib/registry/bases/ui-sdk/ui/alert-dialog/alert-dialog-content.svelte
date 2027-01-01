<script lang="ts">
	import { AlertDialogContent as Primitive } from "@ui-sdk/svelte/alert-dialog";
	import { cn } from "$lib/utils.js";
	import Overlay from "./alert-dialog-overlay.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		size = "default",
		...props
	}: ComponentProps<typeof Primitive> & { size?: "default" | "sm" } = $props();
</script>

<Overlay />
<Primitive
	data-size={size}
	class={cn(
		"cn-alert-dialog-content group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2 outline-none data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
