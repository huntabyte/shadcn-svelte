<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();
	onDestroy(() => toast.dismiss());

	function showToast() {
		const request = new Promise<string>((resolve) => {
			setTimeout(() => resolve("Event"), 2000);
		});

		toast.promise(request, {
			loading: "Creating event…",
			success: (name) => `${name} created.`,
			error: "Could not create event.",
		});
	}
</script>

<Button variant="outline" onclick={showToast}>Create Event</Button>
<Toaster toaster={toast} />
