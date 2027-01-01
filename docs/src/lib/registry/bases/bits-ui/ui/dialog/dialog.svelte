<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const dialogDirection = createDirectionContext();
</script>

<script lang="ts">
	import { Dialog as DialogPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: DialogPrimitive.RootProps = $props();
	dialogDirection.provide();
</script>

<DialogPrimitive.Root bind:open {...restProps} />
