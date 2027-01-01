<script lang="ts">
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { cn } from "$lib/utils.js";
	import TraceIcon from "./trace-icon.svelte";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		children: content,
		...restProps
	}: ComponentProps<typeof Collapsible.Trigger> = $props();
</script>

<Collapsible.Trigger
	data-slot="trace-collapsible-trigger"
	class={cn(
		"cn-trace-collapsible-trigger group/trace-collapsible-trigger flex w-fit max-w-full min-w-0 cursor-pointer items-center text-start text-muted-foreground transition-colors outline-none hover:text-foreground has-[[data-status=error]]:text-destructive",
		className
	)}
	{...restProps}
>
	{#snippet children(state)}
		{@render content?.(state)}
		<TraceIcon class="transition-transform group-aria-expanded/trace-collapsible-trigger:rotate-90">
			<IconPlaceholder
				lucide="ChevronRightIcon"
				tabler="IconChevronRight"
				hugeicons="ArrowRight01Icon"
				phosphor="CaretRightIcon"
				remixicon="RiArrowRightSLine"
			/>
		</TraceIcon>
	{/snippet}
</Collapsible.Trigger>
