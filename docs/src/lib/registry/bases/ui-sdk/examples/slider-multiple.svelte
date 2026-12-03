<script lang="ts">
	import { Slider } from "$lib/registry/bases/ui-sdk/ui/slider/index.js";

	let value = $state([10, 20, 70]);
</script>

<Slider aria-label="Level" bind:value max={100} step={10} class="mx-auto w-full max-w-xs" />
