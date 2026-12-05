<script lang="ts">
	import { CollapsibleTrigger as Primitive } from "@ui-sdk/svelte/collapsible";
	import type { ComponentProps } from "svelte";
	let { ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} />
