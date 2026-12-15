<script lang="ts">
	import { ProgressIndicator as Primitive } from "@ui-sdk/svelte/progress";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive {...props} class={cn("cn-progress-indicator h-full transition-all", className)} />
