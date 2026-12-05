<script lang="ts">
	import { Progress as Primitive } from "@ui-sdk/svelte/progress";
	import { cn } from "$lib/utils.js";
	import ProgressIndicator from "./progress-indicator.svelte";
	import ProgressTrack from "./progress-track.svelte";
	import type { ComponentProps } from "svelte";

	let {
		children: content,
		class: className,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} class={cn("cn-progress-root flex flex-wrap gap-3", className)}>
	{#snippet children(state)}
		{@render content?.(state)}
		<ProgressTrack><ProgressIndicator /></ProgressTrack>
	{/snippet}
</Primitive>
