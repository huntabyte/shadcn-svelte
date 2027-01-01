<script lang="ts">
	import { Command as Primitive } from "@ui-sdk/svelte/command";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		value = $bindable(),
		query = $bindable(),
		pages = $bindable(),
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn("cn-command flex size-full min-h-0 flex-col overflow-hidden", className)}
	{...props}
	bind:value
	bind:query
	bind:pages
/>
