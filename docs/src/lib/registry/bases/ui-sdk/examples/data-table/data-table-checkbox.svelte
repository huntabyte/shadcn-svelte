<script lang="ts">
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import type { ComponentProps } from "svelte";

	let props: ComponentProps<typeof Checkbox> = $props();
</script>

<Checkbox {...props} />
