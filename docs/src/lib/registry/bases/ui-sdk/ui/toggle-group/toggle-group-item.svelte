<script lang="ts">
	import { Toggle as Primitive } from "@ui-sdk/svelte/toggle";
	import {
		type ToggleVariants,
		toggleVariants,
	} from "$lib/registry/bases/ui-sdk/ui/toggle/index.js";
	import { cn } from "$lib/utils.js";
	import { getToggleGroupCtx } from "./toggle-group.svelte";
	import type { ComponentProps } from "svelte";

	let {
		value,
		class: className,
		size = "default",
		variant = "default",
		...restProps
	}: ComponentProps<typeof Primitive> & ToggleVariants = $props();

	const ctx = getToggleGroupCtx();
</script>

<Primitive
	data-slot="toggle-group-item"
	data-variant={ctx.variant || variant}
	data-size={ctx.size || size}
	data-spacing={ctx.spacing}
	class={cn(
		"cn-toggle-group-item shrink-0 focus:z-10 focus-visible:z-10 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:border-s-0 group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:border-t-0 group-data-horizontal/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-s group-data-vertical/toggle-group:data-[spacing=0]:data-[variant=outline]:first:border-t",
		toggleVariants({
			variant: ctx.variant || variant,
			size: ctx.size || size,
		}),
		className
	)}
	{value}
	{...restProps}
/>
