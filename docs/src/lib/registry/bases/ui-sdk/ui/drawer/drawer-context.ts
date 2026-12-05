import { createContext } from "svelte";
import type { Drawer } from "@ui-sdk/svelte/drawer";
import type { ComponentProps } from "svelte";

export type SwipeDirection = "up" | "down" | "left" | "right";

export const [getDrawerContext, setDrawerContext] = createContext<{
	readonly modal: ComponentProps<typeof Drawer>["modal"];
	readonly hasSnapPoints: boolean;
	readonly showSwipeHandle: boolean;
	readonly swipeDirection: SwipeDirection;
}>();
