<script lang="ts">
	import { NavigationMenuItem as Primitive } from "@ui-sdk/svelte/navigation-menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-navigation-menu-item relative", className)} {...props} />
