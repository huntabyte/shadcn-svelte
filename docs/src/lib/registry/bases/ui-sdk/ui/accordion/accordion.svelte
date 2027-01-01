<script lang="ts" generics="T extends string = string">
	import { Accordion as Primitive } from "@ui-sdk/svelte/accordion";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		collapsible = true,
		value = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Primitive<T>> = $props();
</script>

<Primitive
	{...props}
	{collapsible}
	class={cn("cn-accordion flex w-full flex-col", className)}
	bind:value
/>
