<script lang="ts">
	import {
		getComponentBaseHref,
		getComponentDocBase,
		type ComponentBase,
	} from "$lib/component-docs.js";

	let { pathname }: { pathname: string } = $props();

	const options: { id: ComponentBase; label: string }[] = [
		{ id: "bits-ui", label: "Bits UI" },
		{ id: "ui-sdk", label: "UI SDK" },
	];
	const normalizedPath = $derived(pathname.replace(/\/$/, ""));
	const currentBase = $derived(getComponentDocBase(normalizedPath));
</script>

<nav
	aria-label="Component base"
	class="not-typeset inline-flex w-full items-center gap-6"
	data-llm-ignore
>
	{#each options as { id, label } (id)}
		{@const href = getComponentBaseHref(normalizedPath, id)}
		{#if href}
			<a
				{href}
				aria-current={id === currentBase ? "page" : undefined}
				data-active={id === currentBase}
				class="relative inline-flex items-center justify-center gap-1 pt-1 pb-0.5 text-base font-medium text-muted-foreground transition-colors after:absolute after:inset-x-0 after:-bottom-1 after:h-0.5 after:bg-foreground after:opacity-0 after:transition-opacity hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring data-[active=true]:text-foreground data-[active=true]:after:opacity-100"
			>
				{label}
			</a>
		{/if}
	{/each}
</nav>
