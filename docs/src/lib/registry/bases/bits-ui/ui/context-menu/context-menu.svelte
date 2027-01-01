<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const contextMenuDirection = createDirectionContext();
</script>

<script lang="ts">
	import { ContextMenu as ContextMenuPrimitive } from "bits-ui";

	let { open = $bindable(false), dir, ...restProps }: ContextMenuPrimitive.RootProps = $props();
	const direction = contextMenuDirection.provide(() => dir);
</script>

<ContextMenuPrimitive.Root dir={direction()} bind:open {...restProps} />
