<script lang="ts">
	import { Avatar as AvatarPrimitive } from "@ui-sdk/svelte/avatar";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		size = "default",
		...restProps
	}: ComponentProps<typeof AvatarPrimitive> & { size?: "default" | "sm" | "lg" } = $props();
</script>

<AvatarPrimitive
	data-slot="avatar"
	data-size={size}
	class={cn(
		"cn-avatar group/avatar relative flex shrink-0 select-none after:absolute after:inset-0 after:border after:border-border after:mix-blend-darken dark:after:mix-blend-lighten",
		className
	)}
	{...restProps}
/>
