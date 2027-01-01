<script lang="ts">
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		ref = $bindable(null),
		class: className,
		...props
	}: ComponentProps<typeof Button> = $props();
</script>

<Button
	bind:ref
	data-slot="alert-dialog-action"
	class={cn("cn-alert-dialog-action", className)}
	{...props}
/>
