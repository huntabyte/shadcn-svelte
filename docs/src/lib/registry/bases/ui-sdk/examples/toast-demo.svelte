<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();

	onDestroy(() => toast.dismiss());

	function addEvent() {
		toast.success("Event created", {
			description: "Friday at 10:00 AM",
			action: {
				label: "Undo",
				onAction: () => {
					toast("Event removed");
				},
			},
		});
	}
</script>

<Button variant="outline" onclick={addEvent}>Create event</Button>
<Toaster toaster={toast} />
