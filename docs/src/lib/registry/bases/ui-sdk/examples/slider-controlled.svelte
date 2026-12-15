<script lang="ts">
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";

	let value = $state([0.3, 0.7]);
</script>

<div class="mx-auto grid w-full max-w-xs gap-3">
	<div class="flex items-center justify-between gap-2">
		<Label id="slider-demo-temperature-label">Temperature</Label>
		<span class="text-sm text-muted-foreground">{value.join(", ")}</span>
	</div>
	<Slider
		aria-labelledby="slider-demo-temperature-label"
		thumbLabels={["Minimum temperature", "Maximum temperature"]}
		bind:value
		min={0}
		max={1}
		step={0.1}
	/>
</div>
