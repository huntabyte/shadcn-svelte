<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const popoverDirection = createDirectionContext();
</script>

<script lang="ts">
	import { Popover as PopoverPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: PopoverPrimitive.RootProps = $props();
	popoverDirection.provide();
</script>

<PopoverPrimitive.Root bind:open {...restProps} />
