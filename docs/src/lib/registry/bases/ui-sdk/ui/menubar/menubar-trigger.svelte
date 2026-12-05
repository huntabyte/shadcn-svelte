<script lang="ts">
	import { MenuTrigger as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn("cn-menubar-trigger flex items-center outline-hidden select-none", className)}
	{...props}
/>
