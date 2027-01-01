<script lang="ts">
	import { CommandSeparator as Primitive } from "@ui-sdk/svelte/command";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-command-separator", className)} {...props} />
