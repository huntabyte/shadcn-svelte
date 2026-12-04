<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();

	onDestroy(() => toast.dismiss());

	function addEvent() {
		toast("Event created", {
			description: "Sunday, December 3 at 9:00 AM",
			action: { label: "Undo" },
		});
	}
</script>

<Button variant="outline" onclick={addEvent}>Show Toast</Button>
<Toaster toaster={toast} />
