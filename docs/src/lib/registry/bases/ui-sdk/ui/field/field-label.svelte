<script lang="ts">
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...restProps }: ComponentProps<typeof Label> = $props();
</script>

<Label
	data-slot="field-label"
	class={cn(
		"cn-field-label group/field-label peer/field-label flex w-fit",
		"has-[>[data-slot=field]]:w-full has-[>[data-slot=field]]:flex-col",
		className
	)}
	{...restProps}
/>
