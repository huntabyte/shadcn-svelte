<script lang="ts">
	import ArrowUpIcon from "@lucide/svelte/icons/arrow-up";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import { Spinner } from "$lib/registry/bases/bits-ui/ui/spinner/index.js";
</script>

<div class="flex w-full max-w-md flex-col gap-4">
	<InputGroup.Root>
		<InputGroup.Input placeholder="Send a message..." disabled />
		<InputGroup.Addon align="inline-end">
			<Spinner />
		</InputGroup.Addon>
	</InputGroup.Root>
	<InputGroup.Root>
		<InputGroup.Textarea placeholder="Send a message..." disabled />
		<InputGroup.Addon align="block-end">
			<Spinner /> Validating...
			<InputGroup.Button class="ms-auto" variant="default">
				<ArrowUpIcon />
				<span class="sr-only">Send</span>
			</InputGroup.Button>
		</InputGroup.Addon>
	</InputGroup.Root>
</div>
