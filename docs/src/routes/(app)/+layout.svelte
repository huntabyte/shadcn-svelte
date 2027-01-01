<script lang="ts">
	import { ModeWatcher } from "mode-watcher";
	import * as Tooltip from "$lib/registry/bases/bits-ui/ui/tooltip/index.js";
	import ThemeShortcut from "$lib/components/theme-shortcut.svelte";
	import { Toaster } from "$lib/registry/bases/bits-ui/ui/sonner/index.js";
	import { UserConfig, UserConfigContext } from "$lib/user-config.svelte.js";

	let { children, data } = $props();

	// svelte-ignore state_referenced_locally
	UserConfigContext.set(new UserConfig(data.userConfig));
</script>

<ThemeShortcut />
<ModeWatcher defaultMode="system" disableTransitions />

<Tooltip.Provider>
	<Toaster position="top-center" />
	{@render children()}
</Tooltip.Provider>
