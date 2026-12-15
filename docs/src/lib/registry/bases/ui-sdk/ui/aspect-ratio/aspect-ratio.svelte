<script lang="ts">
	import type { HTMLAttributes } from "svelte/elements";
	let {
		children,
		ratio = 1,
		ref = $bindable(null),
		style,
		...props
	}: HTMLAttributes<HTMLDivElement> & { ratio?: number; ref?: HTMLDivElement | null } = $props();
</script>

<div {...props} bind:this={ref} data-slot="aspect-ratio" {style} style:aspect-ratio={ratio}>
	{@render children?.()}
</div>
