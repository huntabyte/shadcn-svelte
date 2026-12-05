<script lang="ts">
	import { AlertDialogTitle as Primitive } from "@ui-sdk/svelte/alert-dialog";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-alert-dialog-title cn-font-heading", className)} {...props} />
