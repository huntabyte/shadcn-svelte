<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const hoverCardDirection = createDirectionContext();
</script>

<script lang="ts">
	import { LinkPreview as HoverCardPrimitive } from "bits-ui";

	let { open = $bindable(false), ...restProps }: HoverCardPrimitive.RootProps = $props();
	hoverCardDirection.provide();
</script>

<HoverCardPrimitive.Root bind:open {...restProps} />
