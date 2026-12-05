<script lang="ts">
	import { Collapsible as Primitive } from "@ui-sdk/svelte/collapsible";
	import type { ComponentProps } from "svelte";
	let { open = $bindable(), ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} bind:open />
