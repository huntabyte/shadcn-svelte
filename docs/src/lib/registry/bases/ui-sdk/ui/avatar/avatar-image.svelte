<script lang="ts">
	import { AvatarImage as AvatarImagePrimitive } from "@ui-sdk/svelte/avatar";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof AvatarImagePrimitive> = $props();
</script>

<AvatarImagePrimitive
	data-slot="avatar-image"
	class={cn("cn-avatar-image aspect-square size-full object-cover", className)}
	{...restProps}
/>
