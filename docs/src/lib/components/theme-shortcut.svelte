<script lang="ts">
	import { toggleMode } from "mode-watcher";

	function handleKeyDown(e: KeyboardEvent) {
		if (
			e.defaultPrevented ||
			e.repeat ||
			e.isComposing ||
			(e.key !== "d" && e.key !== "D") ||
			e.metaKey ||
			e.ctrlKey ||
			e.altKey
		)
			return;
		if (
			(e.target instanceof HTMLElement && e.target.isContentEditable) ||
			e.target instanceof HTMLInputElement ||
			e.target instanceof HTMLTextAreaElement ||
			e.target instanceof HTMLSelectElement
		) {
			return;
		}

		e.preventDefault();
		toggleMode();
	}
</script>

<!-- Toggles light/dark with the "D" key. Mounted once per document (including preview iframes). -->
<svelte:window onkeydown={handleKeyDown} />
