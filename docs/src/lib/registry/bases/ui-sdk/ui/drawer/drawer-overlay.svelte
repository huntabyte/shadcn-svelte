<script lang="ts">
	import { DrawerBackdrop as Primitive } from "@ui-sdk/svelte/drawer";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-drawer-overlay fixed inset-0 select-none", className)} {...props} />
