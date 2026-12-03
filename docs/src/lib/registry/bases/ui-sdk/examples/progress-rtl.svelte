<script lang="ts">
	import { onMount } from "svelte";
	import { Progress } from "$lib/registry/bases/ui-sdk/ui/progress/index.js";

	let value = $state(13);

	onMount(() => {
		const timer = setTimeout(() => (value = 66), 500);
		return () => clearTimeout(timer);
	});
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Progress {value} max={100} class="w-[60%]" />
</div>
