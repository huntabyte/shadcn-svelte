<script lang="ts">
	import { onDestroy } from "svelte";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Toaster, createToaster } from "$lib/registry/bases/ui-sdk/ui/toast/index.js";

	const toast = createToaster();
	onDestroy(() => toast.dismiss());

	function upload() {
		const request = new Promise<string>((resolve) => {
			setTimeout(() => resolve("quarterly-report.pdf"), 1200);
		});

		toast.promise(request, {
			loading: "Uploading report…",
			success: (filename) => `${filename} uploaded`,
			error: "Report upload failed",
		});
	}
</script>

<Button variant="outline" onclick={upload}>Upload report</Button>
<Toaster toaster={toast} />
