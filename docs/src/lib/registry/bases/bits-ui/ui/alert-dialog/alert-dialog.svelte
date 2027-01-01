<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const alertDialogDirection = createDirectionContext();
</script>

<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: AlertDialogPrimitive.RootProps = $props();
	alertDialogDirection.provide();
</script>

<AlertDialogPrimitive.Root bind:open {...restProps} />
