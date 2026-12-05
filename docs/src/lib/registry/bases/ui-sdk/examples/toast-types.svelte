<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();
	onDestroy(() => toast.dismiss());

	const types = [
		{ label: "Default", show: () => toast({ description: "Event has been created." }) },
		{ label: "Success", show: () => toast.success({ description: "Event has been created." }) },
		{
			label: "Info",
			show: () => toast.info({ description: "Arrive 10 minutes before the event." }),
		},
		{
			label: "Warning",
			show: () => toast.warning({ description: "The event cannot start before 8:00 AM." }),
		},
		{ label: "Error", show: () => toast.error({ description: "The event could not be created." }) },
	];
</script>

<div class="flex flex-wrap gap-2">
	{#each types as type (type.label)}
		<Button variant="outline" onclick={type.show}>{type.label}</Button>
	{/each}
</div>

<Toaster toaster={toast} />
