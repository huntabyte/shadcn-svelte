<script lang="ts">
	import { Switch as Primitive } from "@ui-sdk/svelte/switch";
	import { SwitchThumb } from "@ui-sdk/svelte/switch";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		size = "default",
		checked = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Primitive> & { size?: "sm" | "default" } = $props();
</script>

<Primitive
	{...props}
	data-size={size}
	class={cn(
		"cn-switch peer group/switch relative inline-flex items-center transition-all outline-none after:absolute after:-inset-x-3 after:-inset-y-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
		className
	)}
	bind:checked
>
	<SwitchThumb class="cn-switch-thumb pointer-events-none block ring-0 transition-transform" />
</Primitive>
