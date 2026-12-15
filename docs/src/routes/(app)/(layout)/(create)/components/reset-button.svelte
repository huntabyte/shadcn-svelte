<script lang="ts">
	import { Undo02Icon } from "@hugeicons/core-free-icons";
	import { HugeiconsIcon } from "@hugeicons/svelte";
	import * as DropdownMenu from "$lib/registry/bases/bits-ui/ui/dropdown-menu/index.js";
	import * as Kbd from "$lib/registry/bases/bits-ui/ui/kbd/index.js";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	type Props = {
		submenu?: boolean;
	};

	let { submenu = false }: Props = $props();

	const designSystem = useDesignSystem();
</script>

{#if submenu}
	<DropdownMenu.Item
		onSelect={designSystem.reset}
		closeOnSelect={false}
		class="h-[calc(--spacing(13.5))] w-[140px] touch-manipulation justify-between rounded-xl border border-foreground/10 bg-muted/50 select-none focus-visible:border-transparent focus-visible:ring-1 sm:rounded-lg md:w-full md:rounded-lg md:border-transparent md:bg-transparent md:pr-3.5! md:pl-2!"
	>
		<div class="flex flex-col justify-start text-left">
			<div class="text-xs text-muted-foreground">Reset</div>
			<div class="text-sm font-medium text-foreground">Start Over</div>
		</div>
		<Kbd.Group>
			<Kbd.Root class="hidden bg-foreground/10 text-foreground md:flex">⇧</Kbd.Root>
			<Kbd.Root class="hidden bg-foreground/10 text-foreground md:flex">R</Kbd.Root>
		</Kbd.Group>
	</DropdownMenu.Item>
{:else}
	<Button
		variant="ghost"
		size="sm"
		onclick={designSystem.reset}
		class="h-[calc(--spacing(13.5))] w-[140px] touch-manipulation justify-between rounded-xl border border-foreground/10 bg-muted/50 select-none focus-visible:border-transparent focus-visible:ring-1 sm:rounded-lg md:w-full md:rounded-lg md:border-transparent md:bg-transparent md:pr-3.5! md:pl-2!"
	>
		<div class="flex flex-col justify-start text-left">
			<div class="text-xs text-muted-foreground">Reset</div>
			<div class="text-sm font-medium text-foreground">Start Over</div>
		</div>
		<HugeiconsIcon icon={Undo02Icon} className="-translate-x-0.5" />
	</Button>
{/if}
