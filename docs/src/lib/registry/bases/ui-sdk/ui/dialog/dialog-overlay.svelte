<script lang="ts">
	import { DialogBackdrop as Primitive } from "@ui-sdk/svelte/dialog";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn("cn-dialog-overlay fixed inset-0 data-closed:fill-mode-forwards", className)}
	{...props}
/>
