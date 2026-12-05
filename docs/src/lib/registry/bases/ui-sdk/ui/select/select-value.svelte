<script lang="ts">
	import { SelectValue as Primitive } from "@ui-sdk/svelte/select";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-select-value", className)} {...props} />
