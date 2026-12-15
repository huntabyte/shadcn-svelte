<script lang="ts">
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		value = $bindable(),
		class: className,
		render,
		...props
	}: ComponentProps<typeof Textarea> = $props();
</script>

{#snippet control({
	props: attributes,
}: Parameters<NonNullable<ComponentProps<typeof Textarea>["render"]>>[0])}
	<textarea {...attributes} data-slot="input-group-control">{value ?? props.defaultValue}</textarea>
{/snippet}

<Textarea
	render={render ?? control}
	class={cn("cn-input-group-textarea flex-1 resize-none", className)}
	bind:value
	{...props}
/>
