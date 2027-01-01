<script lang="ts" generics="T = string, Multiple extends boolean | undefined = false">
	import { Combobox as Primitive } from "@ui-sdk/svelte/combobox";
	import { provideComboboxAnchor } from "./combobox-context.svelte.js";
	import type { ComponentProps } from "svelte";

	const Root = Primitive<T, Multiple>;
	type Props = ComponentProps<typeof Root>;
	let { value = $bindable(), open = $bindable(), query = $bindable(), ...props }: Props = $props();

	provideComboboxAnchor();
</script>

<Root {...props as Props} bind:value bind:open bind:query />
