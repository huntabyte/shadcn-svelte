<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const selectDirection = createDirectionContext();
</script>

<script lang="ts">
	import { Select as SelectPrimitive } from "bits-ui";

	let {
		open = $bindable(false),
		value = $bindable(),
		...restProps
	}: SelectPrimitive.RootProps = $props();
	selectDirection.provide();
</script>

<SelectPrimitive.Root bind:open bind:value={value as never} {...restProps} />
