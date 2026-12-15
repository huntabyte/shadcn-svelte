<script lang="ts" generics="T = never">
	import { Tooltip as TooltipPrimitive } from "bits-ui";
	import { tooltipDirection } from "./tooltip.svelte";

	let { ref = $bindable(null), ...restProps }: TooltipPrimitive.TriggerProps<T> = $props();

	tooltipDirection.connect(() => ref);
</script>

<TooltipPrimitive.Trigger bind:ref data-slot="tooltip-trigger" {...restProps} />
