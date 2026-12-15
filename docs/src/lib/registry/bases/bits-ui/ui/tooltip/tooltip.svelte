<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const tooltipDirection = createDirectionContext();
</script>

<script lang="ts" generics="T = never">
	import { Tooltip as TooltipPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: TooltipPrimitive.RootProps<T> = $props();
	tooltipDirection.provide();
</script>

<TooltipPrimitive.Root bind:open {...restProps} />
