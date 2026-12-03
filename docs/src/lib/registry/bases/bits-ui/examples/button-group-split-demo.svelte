<script lang="ts">
	import Plus from "@lucide/svelte/icons/plus";
	import * as ButtonGroup from "$lib/registry/bases/bits-ui/ui/button-group/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
</script>

<ButtonGroup.Root>
	<Button variant="secondary">Button</Button>
	<ButtonGroup.Separator />
	<Button variant="secondary" size="icon">
		<Plus />
	</Button>
</ButtonGroup.Root>
