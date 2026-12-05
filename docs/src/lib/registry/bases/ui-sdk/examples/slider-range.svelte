<script lang="ts">
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";

	let value = $state([25, 50]);
</script>

<Slider
	aria-label="Level range"
	thumbLabels={["Minimum level", "Maximum level"]}
	bind:value
	max={100}
	step={5}
	class="mx-auto w-full max-w-xs"
/>
