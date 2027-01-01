<script lang="ts">
	import Minus from "@lucide/svelte/icons/minus";
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<ButtonGroup.Root orientation="vertical" aria-label="Media controls" class="h-fit">
	<Button variant="outline" size="icon" aria-label="Increase volume">
		<Plus />
	</Button>
	<Button variant="outline" size="icon" aria-label="Decrease volume">
		<Minus />
	</Button>
</ButtonGroup.Root>
