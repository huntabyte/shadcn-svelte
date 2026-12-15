<script lang="ts">
	import { CommandShortcut as Primitive } from "@ui-sdk/svelte/command";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-command-shortcut cn-command-shortcut-ui-sdk", className)} {...props} />
