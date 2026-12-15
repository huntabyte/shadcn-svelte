import { getContext, setContext } from "svelte";
import { SvelteSet } from "svelte/reactivity";

const anchorContext = Symbol("combobox-anchor");

export function provideComboboxAnchor() {
	const controls = new SvelteSet<HTMLElement>();
	let trigger = $state<HTMLElement | null>(null);
	let popup = $state<HTMLElement | null>(null);

	function fallback() {
		for (const element of controls) {
			if (element.isConnected && !popup?.contains(element)) return null;
		}
		return trigger;
	}

	return setContext(anchorContext, {
		control(element: HTMLElement) {
			controls.add(element);
			return () => {
				controls.delete(element);
			};
		},
		popup(element: HTMLElement) {
			popup = element;
			const document = element.ownerDocument;
			let focused = false;
			let wasOpen = false;
			const rememberFocus = () => (focused = true);
			const forgetFocus = (event: FocusEvent) => {
				if (event.relatedTarget instanceof Node && !element.contains(event.relatedTarget)) {
					focused = false;
				}
			};
			const restoreFocus = () => {
				const active = document.activeElement;
				if (focused && (active === document.body || element.contains(active))) {
					fallback()?.focus({ preventScroll: true });
				}
				focused = false;
			};
			const updateFocus = () => {
				const open = element.hasAttribute("data-open");
				if (!open) {
					if (wasOpen) restoreFocus();
					wasOpen = false;
					return;
				}
				if (wasOpen || element.hasAttribute("data-starting-style")) return;
				wasOpen = true;
				const anchor = fallback();
				const active = document.activeElement;
				if (
					!anchor ||
					(active !== anchor && active !== document.body && !element.contains(active))
				) {
					return;
				}

				// UI SDK normally leaves focus in the input, which only now exists in this popup.
				for (const control of controls) {
					if (control instanceof HTMLInputElement && element.contains(control)) {
						control.focus({ preventScroll: true });
						break;
					}
				}
			};
			const observer = new MutationObserver(updateFocus);
			observer.observe(element, {
				attributes: true,
				attributeFilter: ["data-open", "data-starting-style"],
			});
			element.addEventListener("focusin", rememberFocus);
			element.addEventListener("focusout", forgetFocus);
			queueMicrotask(updateFocus);

			return () => {
				observer.disconnect();
				element.removeEventListener("focusin", rememberFocus);
				element.removeEventListener("focusout", forgetFocus);
				if (wasOpen) restoreFocus();
				if (popup === element) popup = null;
			};
		},
		trigger(element: HTMLElement) {
			const activate = () => (trigger = element);
			trigger ??= element;
			element.addEventListener("focus", activate);
			element.addEventListener("pointerdown", activate);
			return () => {
				element.removeEventListener("focus", activate);
				element.removeEventListener("pointerdown", activate);
				if (trigger === element) trigger = null;
			};
		},
		fallback,
	});
}

export function useComboboxAnchor() {
	return getContext<ReturnType<typeof provideComboboxAnchor> | undefined>(anchorContext);
}
