<script lang="ts">
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { value = $bindable(), class: className, ...props }: ComponentProps<typeof Input> = $props();
</script>

<Input
	data-slot="input-group-control"
	class={cn("cn-input-group-input flex-1", className)}
	bind:value
	{...props}
/>
