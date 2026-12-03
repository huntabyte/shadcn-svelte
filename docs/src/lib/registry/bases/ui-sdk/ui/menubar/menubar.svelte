<script lang="ts">
	import { Menubar as Primitive } from "@ui-sdk/svelte/menubar";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-menubar flex items-center", className)} {...props} />
