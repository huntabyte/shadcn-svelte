<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const sheetDirection = createDirectionContext();
</script>

<script lang="ts">
	import { Dialog as SheetPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: SheetPrimitive.RootProps = $props();
	sheetDirection.provide();
</script>

<SheetPrimitive.Root bind:open {...restProps} />
