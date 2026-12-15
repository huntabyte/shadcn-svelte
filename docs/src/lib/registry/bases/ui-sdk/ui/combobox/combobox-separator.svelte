<script lang="ts">
	import { ComboboxSeparator as Primitive } from "@ui-sdk/svelte/combobox";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let { class: className, ...props }: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive class={cn("cn-combobox-separator", className)} {...props} />
