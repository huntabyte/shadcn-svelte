<script lang="ts">
	import { Label } from "$lib/registry/bases/bits-ui/ui/label/index.js";
	import { Slider } from "$lib/registry/bases/bits-ui/ui/slider/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";

	let value = $state([0.3, 0.7]);
</script>

<Example title="Controlled">
	<div class="grid w-full gap-3">
		<div class="flex items-center justify-between gap-2">
			<Label for="slider-demo-temperature">Temperature</Label>
			<span class="text-sm text-muted-foreground">
				{value.join(", ")}
			</span>
		</div>
		<Slider id="slider-demo-temperature" type="multiple" bind:value min={0} max={1} step={0.1} />
	</div>
</Example>
