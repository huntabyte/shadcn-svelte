<script lang="ts">
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		value = $bindable(),
		class: className,
		render,
		...props
	}: ComponentProps<typeof Input> = $props();
</script>

{#snippet control({
	props: attributes,
}: Parameters<NonNullable<ComponentProps<typeof Input>["render"]>>[0])}
	<input {...attributes} data-slot="input-group-control" />
{/snippet}

<Input
	render={render ?? control}
	class={cn("cn-input-group-input flex-1", className)}
	bind:value
	{...props}
/>
