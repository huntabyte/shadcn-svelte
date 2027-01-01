<script lang="ts">
	import { ModeWatcher } from "mode-watcher";
	import { onMount } from "svelte";
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import ThemeShortcut from "$lib/components/theme-shortcut.svelte";
	import { syncMenuColor } from "$lib/features/design-system/index.js";
	import { DEFAULT_CONFIG } from "$lib/registry/config.js";

	let { children } = $props();

	onMount(() => syncMenuColor(DEFAULT_CONFIG.menuColor));
</script>

<ThemeShortcut />
<ModeWatcher />
<Tooltip.Provider>
	{@render children()}
</Tooltip.Provider>
