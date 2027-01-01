<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/bases/bits-ui/ui/input-group/index.js";
	import { Kbd } from "$lib/registry/bases/bits-ui/ui/kbd/index.js";
</script>

<InputGroup.Root class="max-w-sm">
	<InputGroup.Input placeholder="Search..." />
	<InputGroup.Addon>
		<SearchIcon class="text-muted-foreground" />
	</InputGroup.Addon>
	<InputGroup.Addon align="inline-end">
		<Kbd>⌘K</Kbd>
	</InputGroup.Addon>
</InputGroup.Root>
