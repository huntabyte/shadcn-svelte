<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";

	let value = $state([200, 800]);
</script>

<Field.Field class="w-full max-w-xs">
	<Field.Title>Price Range</Field.Title>
	<Field.Description>
		Set your budget range ($<span class="font-medium tabular-nums">{value[0]}</span> -
		<span class="font-medium tabular-nums">{value[1]}</span>).
	</Field.Description>
	<Slider
		type="multiple"
		bind:value
		max={1000}
		min={0}
		step={10}
		class="mt-2 w-full"
		aria-label="Price range"
		thumbLabels={["Minimum price", "Maximum price"]}
	/>
</Field.Field>
