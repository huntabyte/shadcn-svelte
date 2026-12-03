<script lang="ts">
	import { Input as Primitive } from "@ui-sdk/svelte/input";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		value = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{...props}
	class={cn(
		"cn-input w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	bind:value
/>
