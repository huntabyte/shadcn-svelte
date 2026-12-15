<script lang="ts">
	import { Textarea as Primitive } from "@ui-sdk/svelte/textarea";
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
		"cn-textarea flex field-sizing-content min-h-16 w-full outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
		className
	)}
	bind:value
/>
