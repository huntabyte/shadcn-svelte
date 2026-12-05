<script lang="ts">
	import { page } from "$app/state";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import TailwindIndicator from "$lib/components/tailwind-indicator.svelte";
	import Button from "$lib/registry/bases/bits-ui/ui/button/button.svelte";
	import type { Component } from "svelte";

	let { data } = $props();

	const createExampleComponents = import.meta.glob(
		"/src/lib/registry/bases/bits-ui/examples/create/*/*.svelte"
	);
	const exampleComponentPath = $derived(
		`/src/lib/registry/bases/bits-ui/examples/create/${data.example.name}/${data.example.name}.svelte`
	);
	const loadExampleComponent = $derived(createExampleComponents[exampleComponentPath]);
	const ComponentPromise = $derived(
		loadExampleComponent
			? (loadExampleComponent() as Promise<{ default: Component }>)
			: Promise.reject(new Error(`Missing preview component: ${exampleComponentPath}`))
	);
</script>

{#if page.url.searchParams.get("fromPreview") === "true"}
	<Button
		class="absolute top-2 right-2 isolate z-10"
		href="/create/{data.example.name}{page.url.search}"
		variant="ghost"
		size="icon-sm"
	>
		<IconPlaceholder
			lucide="MinimizeIcon"
			tabler="IconMinimize"
			hugeicons="ArrowShrinkIcon"
			phosphor="CornersInIcon"
			remixicon="RiExpandDiagonalLine"
		/>
	</Button>
{/if}
{#await ComponentPromise then { default: Component }}
	<Component />
{/await}
<TailwindIndicator />
