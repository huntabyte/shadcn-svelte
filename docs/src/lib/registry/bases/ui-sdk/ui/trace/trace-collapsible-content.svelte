<script lang="ts">
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...restProps
	}: ComponentProps<typeof Collapsible.Content> = $props();
</script>

<Collapsible.Content
	data-slot="trace-collapsible-content"
	class="cn-trace-collapsible-content h-(--collapsible-panel-height) min-w-0 overflow-hidden transition-[height] data-ending-style:h-0 data-starting-style:h-0"
	{...restProps}
>
	{#snippet children(state)}
		<div
			data-slot="trace-collapsible-content-inner"
			class={cn(
				"cn-trace-collapsible-content-inner min-w-0 wrap-break-word text-muted-foreground",
				className
			)}
		>
			{@render content?.(state)}
		</div>
	{/snippet}
</Collapsible.Content>
