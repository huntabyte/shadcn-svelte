<script lang="ts">
	import { Tooltip as Primitive } from "@ui-sdk/svelte/tooltip";
	import type { ComponentProps } from "svelte";

	let { delay = 0, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {delay} {...props} />
