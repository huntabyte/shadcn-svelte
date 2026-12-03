<script lang="ts">
	import { Calendar } from "$lib/registry/bases/ui-sdk/ui/calendar/index.js";
	import type { ComponentProps } from "svelte";

	let {
		value = $bindable(),
		month = $bindable(),
		...props
	}: ComponentProps<typeof Calendar> = $props();
</script>

<Calendar {...props} mode="range" bind:value bind:month />
