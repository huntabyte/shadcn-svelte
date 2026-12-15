<script lang="ts">
	import { PopoverDescription as Primitive } from "@ui-sdk/svelte/popover";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-popover-description", className)} {...props} />
