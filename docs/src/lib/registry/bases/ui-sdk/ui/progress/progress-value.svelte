<script lang="ts">
	import { ProgressValue as Primitive } from "@ui-sdk/svelte/progress";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} class={cn("cn-progress-value", className)} />
