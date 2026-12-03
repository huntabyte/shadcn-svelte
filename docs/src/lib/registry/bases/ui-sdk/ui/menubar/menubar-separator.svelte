<script lang="ts">
	import { MenuSeparator as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-menubar-separator -mx-1 my-1 h-px", className)} {...props} />
