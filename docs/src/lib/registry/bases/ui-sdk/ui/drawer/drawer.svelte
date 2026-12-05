<script lang="ts">
	import { Drawer as Primitive } from "@ui-sdk/svelte/drawer";
	import { type SwipeDirection, setDrawerContext } from "./drawer-context.js";
	import type { ComponentProps } from "svelte";

	let {
		open = $bindable(),
		snapPoint = $bindable(),
		modal = true,
		snapPoints,
		showSwipeHandle = false,
		swipeDirection = "down",
		...props
	}: ComponentProps<typeof Primitive> & {
		showSwipeHandle?: boolean;
		swipeDirection?: SwipeDirection;
	} = $props();

	const sides = { down: "bottom", up: "top", left: "left", right: "right" } as const;
	setDrawerContext({
		get modal() {
			return modal;
		},
		get hasSnapPoints() {
			return Boolean(snapPoints?.length);
		},
		get showSwipeHandle() {
			return showSwipeHandle;
		},
		get swipeDirection() {
			return swipeDirection;
		},
	});
</script>

<Primitive {modal} {snapPoints} side={sides[swipeDirection]} {...props} bind:open bind:snapPoint />
