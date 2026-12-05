<script lang="ts">
	import { DrawerDescription as Primitive } from "@ui-sdk/svelte/drawer";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-drawer-description text-balance", className)} {...props} />
