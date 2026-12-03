<script lang="ts">
	import { ProgressTrack as Primitive } from "@ui-sdk/svelte/progress";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	{...props}
	class={cn("cn-progress-track relative flex w-full items-center overflow-x-hidden", className)}
/>
