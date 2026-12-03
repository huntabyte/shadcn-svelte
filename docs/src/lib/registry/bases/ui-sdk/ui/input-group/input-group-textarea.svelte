<script lang="ts">
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		value = $bindable(),
		class: className,
		...props
	}: ComponentProps<typeof Textarea> = $props();
</script>

<Textarea
	data-slot="input-group-control"
	class={cn("cn-input-group-textarea flex-1 resize-none", className)}
	bind:value
	{...props}
/>
