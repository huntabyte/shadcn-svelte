<script lang="ts">
	import { PersistedState } from "runed";
	import * as Dialog from "$lib/registry/bases/bits-ui/ui/dialog/index.js";
	import Logo from "$lib/components/logo.svelte";
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";

	const dismissed = new PersistedState("shadcn-create-welcome-dialog", false);
</script>

<Dialog.Root bind:open={() => !dismissed.current, (v) => (dismissed.current = !v)}>
	<Dialog.Content
		showCloseButton={false}
		class="dialog-ring max-w-92 min-w-0 gap-0 overflow-hidden rounded-xl p-0 sm:max-w-sm dark:bg-neutral-900"
	>
		<div
			class="flex aspect-[2/1.2] w-full items-center justify-center rounded-t-xl bg-neutral-950 text-center text-neutral-100 sm:aspect-2/1"
		>
			<div class="font-mono text-2xl font-bold">
				<Logo class="size-12" />
			</div>
		</div>
		<Dialog.Header class="gap-1 p-4">
			<Dialog.Title class="text-left text-base">Build your own shadcn-svelte</Dialog.Title>
			<Dialog.Description class="text-left leading-relaxed text-foreground">
				Customize everything from the ground up. Pick your component library, font, color scheme,
				and more.
			</Dialog.Description>
			<Dialog.Description class="mt-2 text-left leading-relaxed font-medium text-foreground">
				Available for SvelteKit, Vite, and Astro.
			</Dialog.Description>
		</Dialog.Header>
		<Dialog.Footer class="m-0">
			<Dialog.Close>
				{#snippet child({ props })}
					<Button class="w-full rounded-lg shadow-none" {...props}>Get Started</Button>
				{/snippet}
			</Dialog.Close>
		</Dialog.Footer>
	</Dialog.Content>
</Dialog.Root>
