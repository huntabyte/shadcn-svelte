<script lang="ts">
	import { ToastTitle as Primitive } from "@ui-sdk/svelte/toast";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("text-sm font-medium", className)} {...props} />
