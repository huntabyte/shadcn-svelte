<script lang="ts">
	import { AvatarFallback as AvatarFallbackPrimitive } from "@ui-sdk/svelte/avatar";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof AvatarFallbackPrimitive> = $props();
</script>

<AvatarFallbackPrimitive
	data-slot="avatar-fallback"
	class={cn(
		"cn-avatar-fallback flex size-full items-center justify-center text-sm group-data-[size=sm]/avatar:text-xs",
		className
	)}
	{...restProps}
/>
