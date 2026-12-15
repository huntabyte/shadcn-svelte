<script lang="ts">
	import { MenuContextTrigger as Primitive } from "@ui-sdk/svelte/menu";
	import { cn } from "$lib/utils.js";
	import type { ComponentProps } from "svelte";

	let {
		class: className,
		disabled,
		onkeydown,
		...props
	}: ComponentProps<typeof Primitive> = $props();
</script>

<Primitive
	class={cn("cn-context-menu-trigger select-none", className)}
	{...props}
	{disabled}
	onkeydown={(event) => {
		onkeydown?.(event);
		if (
			event.defaultPrevented ||
			disabled ||
			!(event.key === "ContextMenu" || (event.shiftKey && event.key === "F10"))
		) {
			return;
		}

		// Some browsers do not generate a contextmenu event from the keyboard shortcut.
		event.preventDefault();
		event.currentTarget.dispatchEvent(new MouseEvent("contextmenu", { cancelable: true }));
	}}
/>
