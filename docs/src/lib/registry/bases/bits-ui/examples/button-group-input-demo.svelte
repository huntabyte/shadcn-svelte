<script lang="ts">
	import Search from "@lucide/svelte/icons/search";
	import * as ButtonGroup from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { Input } from "$lib/registry/bases/bits-ui/ui/input/index.js";
</script>

<ButtonGroup.Root>
	<Input placeholder="Search..." />
	<Button variant="outline" aria-label="Search">
		<Search />
	</Button>
</ButtonGroup.Root>
