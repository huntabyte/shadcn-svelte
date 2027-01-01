<script lang="ts">
	import { TabsPanel as Primitive } from "@ui-sdk/svelte/tabs";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} class={cn("cn-tabs-content flex-1 outline-none", className)} />
