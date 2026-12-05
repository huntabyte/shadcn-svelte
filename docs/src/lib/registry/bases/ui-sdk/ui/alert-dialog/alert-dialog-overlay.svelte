<script lang="ts">
	import { AlertDialogBackdrop as Primitive } from "@ui-sdk/svelte/alert-dialog";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn(
		"cn-alert-dialog-overlay fixed inset-0 isolate z-50 data-closed:fill-mode-forwards",
		className
	)}
	{...props}
/>
