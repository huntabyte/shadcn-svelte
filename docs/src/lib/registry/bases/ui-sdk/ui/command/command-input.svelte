<script lang="ts">
	import { CommandInput } from "@ui-sdk/svelte/command";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { InputGroup, InputGroupAddon } from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";
	let {
		class: className,
		id,
		placeholder,
		...props
	}: ComponentProps<typeof CommandInput> = $props();
</script>

<div data-slot="command-input-wrapper" class="cn-command-input-wrapper shrink-0">
	<InputGroup class="cn-command-input-group">
		<CommandInput
			{id}
			{placeholder}
			aria-label={placeholder || "Search"}
			class={cn(
				"cn-command-input outline-hidden disabled:cursor-not-allowed disabled:opacity-50",
				className
			)}
			{...props}
		/>
		<InputGroupAddon>
			<IconPlaceholder
				lucide="SearchIcon"
				tabler="IconSearch"
				hugeicons="SearchIcon"
				phosphor="MagnifyingGlassIcon"
				remixicon="RiSearchLine"
				class="cn-command-input-icon"
			/>
		</InputGroupAddon>
	</InputGroup>
</div>
