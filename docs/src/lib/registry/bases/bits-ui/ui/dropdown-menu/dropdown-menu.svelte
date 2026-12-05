<script lang="ts" module>
	import { createDirectionContext } from "$lib/registry/bases/bits-ui/hooks/use-direction.svelte.js";

	export const dropdownMenuDirection = createDirectionContext();
</script>

<script lang="ts">
	import { DropdownMenu as DropdownMenuPrimitive } from "bits-ui";

	let { open = $bindable(false), dir, ...restProps }: DropdownMenuPrimitive.RootProps = $props();
	const direction = dropdownMenuDirection.provide(() => dir);
</script>

<DropdownMenuPrimitive.Root dir={direction()} bind:open {...restProps} />
