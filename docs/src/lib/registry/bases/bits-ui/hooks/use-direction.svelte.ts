import { getContext, setContext } from "svelte";

export type Direction = "ltr" | "rtl";

/** Resolve direction from an element's DOM scope and update when that scope changes. */
export function useDirection(
	getAnchor: () => HTMLElement | null | undefined,
	getExplicitDirection: () => Direction | undefined = () => undefined
) {
	let inherited = $state<Direction>();

	$effect(() => {
		if (getExplicitDirection()) return;
		const anchor = getAnchor() ?? document.body;

		function update() {
			inherited = getComputedStyle(anchor).direction === "rtl" ? "rtl" : "ltr";
		}

		update();

		const observer = new MutationObserver(update);
		for (let scope: HTMLElement | null = anchor; scope; scope = scope.parentElement) {
			observer.observe(scope, { attributes: true, attributeFilter: ["dir"] });
		}
		return () => observer.disconnect();
	});

	return () => getExplicitDirection() ?? inherited;
}

/** Share a trigger's direction with a popup whose content may render elsewhere. */
export function createDirectionContext() {
	type Scope = {
		readDirection: ReturnType<typeof useDirection>;
		link: (element: HTMLElement) => () => void;
	};
	const key = Symbol("direction");

	return {
		provide(getExplicitDirection?: () => Direction | undefined) {
			let anchor = $state<HTMLElement | null>(null);
			const readDirection = useDirection(() => anchor, getExplicitDirection);
			setContext<Scope>(key, {
				readDirection,
				link(element) {
					anchor = element;
					return () => {
						if (anchor === element) anchor = null;
					};
				},
			});
			return readDirection;
		},
		connect(getTrigger: () => HTMLElement | null) {
			const scope = getContext<Scope | undefined>(key);
			$effect(() => {
				const trigger = getTrigger();
				if (trigger) return scope?.link(trigger);
			});
		},
		get() {
			return getContext<Scope | undefined>(key)?.readDirection;
		},
	};
}
