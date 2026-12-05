<script lang="ts">
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { Spinner } from "$lib/registry/bases/bits-ui/ui/spinner/index.js";
</script>

<div class="flex items-center gap-4 [--radius:1.2rem]">
	<Badge>
		<Spinner />
		Syncing
	</Badge>
	<Badge variant="secondary">
		<Spinner />
		Updating
	</Badge>
	<Badge variant="outline">
		<Spinner />
		Processing
	</Badge>
</div>
