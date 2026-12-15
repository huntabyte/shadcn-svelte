<script lang="ts">
	import { Progress, ProgressLabel } from "$lib/registry/bases/ui-sdk/ui/progress/index.js";
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";

	let value = $state(50);
</script>

<div class="flex w-full max-w-sm flex-col gap-4">
	<Progress {value}>
		<ProgressLabel class="sr-only">Progress</ProgressLabel>
	</Progress>
	<Slider aria-label="Set progress" bind:value min={0} max={100} step={1} />
</div>
