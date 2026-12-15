<script lang="ts" generics="T extends string = string">
	import { Tabs as Primitive } from "@ui-sdk/svelte/tabs";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		orientation = "horizontal",
		value = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Primitive<T>> = $props();
</script>

<Primitive
	{...props}
	{orientation}
	class={cn("cn-tabs group/tabs flex data-horizontal:flex-col", className)}
	bind:value
/>
