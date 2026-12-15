import type { MenuColorValue } from "$lib/registry/config.js";

/**
 * Menu content components ship with `cn-menu-target cn-menu-translucent` so every menu color can be
 * previewed. This keeps rendered menus in sync with `menuColor` (toggling `dark` for inverted menus
 * and `cn-menu-translucent` for translucent ones), including menus that are portaled in later.
 *
 * Returns a cleanup function.
 */
export function syncMenuColor(menuColor: MenuColorValue): () => void {
	const isInvertedMenu = menuColor === "inverted" || menuColor === "inverted-translucent";
	const isTranslucentMenu =
		menuColor === "default-translucent" || menuColor === "inverted-translucent";

	let frameId = 0;

	const updateMenuElements = () => {
		const menus = document.querySelectorAll<HTMLElement>(
			".cn-menu-target, [data-menu-translucent]"
		);
		const changes = Array.from(menus).flatMap((element) => {
			const invert =
				element.classList.contains("cn-menu-target") &&
				element.classList.contains("dark") !== isInvertedMenu;
			const translucent = element.classList.contains("cn-menu-translucent") !== isTranslucentMenu;
			return invert || translucent
				? [{ element, invert, translucent, transition: element.style.transition }]
				: [];
		});

		// Subtree updates also happen while popups animate. Skip the style writes and
		// layout flush when the palette already matches.
		if (changes.length === 0) return;

		for (const { element, invert, translucent } of changes) {
			element.style.transition = "none";
			if (invert) element.classList.toggle("dark", isInvertedMenu);
			if (translucent) {
				element.classList.toggle("cn-menu-translucent", isTranslucentMenu);
				element.toggleAttribute("data-menu-translucent", !isTranslucentMenu);
			}
		}

		void document.body.offsetHeight;

		for (const { element, transition } of changes) {
			element.style.transition = transition;
		}
	};

	updateMenuElements();

	const observer = new MutationObserver(() => {
		if (frameId) return;

		frameId = window.requestAnimationFrame(() => {
			frameId = 0;
			updateMenuElements();
		});
	});

	observer.observe(document.body, { childList: true, subtree: true });

	return () => {
		observer.disconnect();
		if (frameId) {
			window.cancelAnimationFrame(frameId);
			frameId = 0;
		}
	};
}
