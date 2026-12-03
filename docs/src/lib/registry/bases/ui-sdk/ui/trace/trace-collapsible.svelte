<script lang="ts">
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		open = $bindable(false),
		class: className,
		...restProps
	}: ComponentProps<typeof Collapsible.Root> = $props();
</script>

<Collapsible.Root
	bind:open
	data-slot="trace-collapsible"
	class={cn("cn-trace-collapsible flex w-full min-w-0 flex-col", className)}
	{...restProps}
/>
