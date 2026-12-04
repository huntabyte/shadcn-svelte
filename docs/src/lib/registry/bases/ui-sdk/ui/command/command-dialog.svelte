<script lang="ts">
	import {
		Root,
		Content,
		Header,
		Title,
		Description,
	} from "$lib/registry/bases/ui-sdk/ui/dialog/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		open = $bindable(),
		title = "Command Palette",
		description = "Search for a command to run...",
		children,
		class: className,
		showCloseButton = false,
		...props
	}: ComponentProps<typeof Root> & {
		title?: string;
		description?: string;
		class?: string;
		showCloseButton?: boolean;
	} = $props();
</script>

<Root bind:open {...props}>
	<Content
		class={cn(
			"cn-command-dialog top-1/3 flex max-h-[calc(100dvh*2/3_-_1rem)] translate-y-0 flex-col overflow-hidden p-0",
			className
		)}
		{showCloseButton}
	>
		<Header class="sr-only">
			<Title>{title}</Title>
			<Description>{description}</Description>
		</Header>
		{@render children?.()}
	</Content>
</Root>
