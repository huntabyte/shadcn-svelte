<script lang="ts">
	import {
		Progress,
		ProgressLabel,
		ProgressValue,
	} from "$lib/registry/bases/ui-sdk/ui/progress/index.js";
</script>

<Progress value={66} class="w-full max-w-sm">
	<ProgressLabel>Uploading files</ProgressLabel>
	<ProgressValue class="ml-auto" />
</Progress>
