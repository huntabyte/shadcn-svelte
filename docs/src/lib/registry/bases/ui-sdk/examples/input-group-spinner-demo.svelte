<script lang="ts">
	import LoaderIcon from "@lucide/svelte/icons/loader";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { Spinner } from "$lib/registry/bases/ui-sdk/ui/spinner/index.js";
</script>

<div class="grid w-full max-w-sm gap-4">
	<InputGroup.Root>
		<InputGroup.Input aria-label="Search" placeholder="Searching..." />
		<InputGroup.Addon align="inline-end">
			<Spinner />
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input aria-label="Process input" placeholder="Processing..." />
		<InputGroup.Addon>
			<Spinner />
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input aria-label="Changes" placeholder="Saving changes..." />
		<InputGroup.Addon align="inline-end">
			<InputGroup.Text>Saving...</InputGroup.Text>
			<Spinner />
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Input aria-label="Data" placeholder="Refreshing data..." />
		<InputGroup.Addon>
			<LoaderIcon class="animate-spin" />
		</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">
			<InputGroup.Text class="text-muted-foreground">Please wait...</InputGroup.Text>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
