<script lang="ts">
	import {
		getComponentBaseHref,
		getComponentDocBase,
		type ComponentBase,
	} from "$lib/component-docs.js";
	import { cn } from "$lib/utils.js";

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
	class="inline-flex w-fit gap-1 rounded-lg bg-muted p-1 text-muted-foreground"
	data-llm-ignore
>
	{#each options as { id, label } (id)}
		<a
			href={getComponentBaseHref(normalizedPath, id)}
			aria-current={id === currentBase ? "page" : undefined}
			class={cn(
				"rounded-md px-3 py-1.5 text-sm font-medium hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
				id === currentBase && "bg-background text-foreground shadow-xs"
			)}
		>
			{label}
		</a>
	{/each}
</nav>
