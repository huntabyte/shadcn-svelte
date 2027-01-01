<script lang="ts">
	import { ComboboxInput as Primitive } from "@ui-sdk/svelte/combobox";
	import { cn } from "$lib/utils.js";
	import { useComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
	const combobox = useComboboxAnchor();
</script>

<Primitive
	class={cn("cn-combobox-chip-input min-w-16 flex-1 outline-none", className)}
	{...props}
	{@attach combobox?.control}
/>
