<script lang="ts">
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/bases/ui-sdk/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<ButtonGroup.Root>
	<Button variant="secondary">Button</Button>
	<ButtonGroup.Separator />
	<Button variant="secondary" size="icon" aria-label="Add">
		<Plus />
	</Button>
</ButtonGroup.Root>
