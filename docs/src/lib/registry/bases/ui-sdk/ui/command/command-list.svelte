<script lang="ts">
	import { CommandList as Primitive } from "@ui-sdk/svelte/command";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn("cn-command-list min-h-0 overflow-x-hidden overflow-y-auto", className)}
	{...props}
/>
