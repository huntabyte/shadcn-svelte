<script lang="ts">
	import * as Tabs from "$lib/registry/bases/bits-ui/ui/tabs/index.js";
	import { type InstallationType } from "$lib/user-config.svelte.js";
	import { UserConfigContext } from "$lib/user-config.svelte.js";
	import type { ComponentProps } from "svelte";

	let { children }: ComponentProps<typeof Tabs.Root> = $props();

	const userConfig = UserConfigContext.get();
</script>

<Tabs.Root
	value={userConfig.current.installationType}
	onValueChange={(v) => userConfig.setConfig({ installationType: v as InstallationType })}
	class="relative mt-6 w-full *:data-[slot=tabs-list]:gap-6"
>
	{@render children?.()}
</Tabs.Root>
