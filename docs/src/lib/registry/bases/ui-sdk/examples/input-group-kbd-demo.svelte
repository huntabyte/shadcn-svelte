<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
	import { Kbd } from "$lib/registry/bases/ui-sdk/ui/kbd/index.js";
</script>

<InputGroup.Root class="max-w-sm">
	<InputGroup.Input aria-label="Search" placeholder="Search..." />
	<InputGroup.Addon>
		<SearchIcon class="text-muted-foreground" />
	</InputGroup.Addon>
	<InputGroup.Addon align="inline-end">
		<Kbd>⌘K</Kbd>
	</InputGroup.Addon>
</InputGroup.Root>
