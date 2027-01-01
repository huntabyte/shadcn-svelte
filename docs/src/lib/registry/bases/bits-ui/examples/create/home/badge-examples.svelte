<script lang="ts">
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
	import { Spinner } from "$lib/registry/bases/bits-ui/ui/spinner/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Badge" class="items-center justify-center">
	<div class="flex items-center justify-center gap-2">
		<Badge>
			<Spinner data-icon="inline-start" />
			Syncing
		</Badge>
		<Badge variant="secondary">
			<Spinner data-icon="inline-start" />
			Updating
		</Badge>
		<Badge variant="outline">
			<Spinner data-icon="inline-start" />
			Loading
		</Badge>
		<Badge variant="link" class="hidden sm:flex">
			<Spinner data-icon="inline-start" />
			Link
		</Badge>
	</div>
</Example>
