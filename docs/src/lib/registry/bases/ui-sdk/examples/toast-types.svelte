<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();
	onDestroy(() => toast.dismiss());

	const types = [
		{ label: "Message", show: () => toast("Event created") },
		{ label: "Success", show: () => toast.success("Changes saved") },
		{ label: "Info", show: () => toast.info("An update is available") },
		{ label: "Warning", show: () => toast.warning("Your session is about to expire") },
		{ label: "Error", show: () => toast.error("Changes could not be saved") },
	];
</script>

<div class="flex flex-wrap items-center justify-center gap-2">
	{#each types as type (type.label)}
		<Button variant="outline" onclick={type.show}>{type.label}</Button>
	{/each}
</div>

<Toaster toaster={toast} />
