<script lang="ts">
	import * as Select from "$lib/registry/bases/bits-ui/ui/select/index.js";
	import ComponentCodeViewerCopyCodeButton from "./component-code-viewer-copy-code-button.svelte";
	import { ComponentCodeViewerContext } from "./component-code-viewer.svelte";
	import { getIconForLanguageExtension } from "../icons/icons.js";

	const ctx = ComponentCodeViewerContext.get();
	const file = $derived(ctx.highlightedFiles?.find((f) => f.target === ctx.activeFile) ?? null);
	const language = $derived(file?.target?.split(".").pop() ?? "svelte");
	const Icon = $derived(getIconForLanguageExtension(language));
	const showFileTree = $derived(ctx.allowSidebar !== false);
	const hideSidebar = $derived(ctx.allowSidebar === false);
</script>

{#if file}
	<!-- svelte-ignore a11y_figcaption_parent -->
	<!-- When sidebar is hidden, show Select at all screen sizes -->
	{#if hideSidebar}
		<div
			class="flex h-12 shrink-0 items-center gap-2 border-b px-2 py-2 text-code-foreground select-none [&_svg]:size-4 [&_svg]:text-code-foreground [&_svg]:opacity-70"
			data-language={language}
		>
			<Select.Root
				type="single"
				bind:value={() => ctx.activeFile ?? "", (v) => (ctx.activeFile = v)}
			>
				<Select.Trigger class="w-76 justify-start [&>svg]:ms-auto">
					<Icon class="!ms-0" />
					{file.target.split("/").pop()}
				</Select.Trigger>
				<Select.Content>
					<Select.Group>
						{#if ctx.tree}
							{@const tree = ctx.tree[0]}
							{#if tree && tree.children}
								{#each tree.children as file (file.name)}
									<Select.Item value={file.path ?? ""}>
										{file.name}
									</Select.Item>
								{/each}
							{/if}
						{/if}
					</Select.Group>
				</Select.Content>
			</Select.Root>
			<div class="ms-auto flex items-center gap-2">
				<ComponentCodeViewerCopyCodeButton />
			</div>
		</div>
	{:else}
		<!-- When sidebar is shown, show file name on desktop and Select on mobile -->
		<figcaption
			class="hidden h-12 shrink-0 items-center gap-2 border-b px-4 py-2 text-code-foreground select-none md:flex [&_svg]:size-4 [&_svg]:text-code-foreground [&_svg]:opacity-70"
			data-language={language}
		>
			<Icon />
			{file.target.split("/").pop()}
			<div class="ms-auto flex items-center gap-2">
				<ComponentCodeViewerCopyCodeButton />
			</div>
		</figcaption>
		{#if showFileTree}
			<div
				class="flex h-12 shrink-0 items-center gap-2 border-b px-2 py-2 text-code-foreground md:hidden [&_svg]:size-4 [&_svg]:text-code-foreground [&_svg]:opacity-70"
			>
				<Select.Root
					type="single"
					bind:value={() => ctx.activeFile ?? "", (v) => (ctx.activeFile = v)}
				>
					<Select.Trigger class="w-76 justify-start [&>svg]:ms-auto">
						<Icon class="!ms-0" />
						{file.target.split("/").pop()}
					</Select.Trigger>
					<Select.Content>
						<Select.Group>
							{#if ctx.tree}
								{@const tree = ctx.tree[0]}
								{#if tree && tree.children}
									{#each tree.children as file (file.name)}
										<Select.Item value={file.path ?? ""}>
											{file.name}
										</Select.Item>
									{/each}
								{/if}
							{/if}
						</Select.Group>
					</Select.Content>
				</Select.Root>
				<div class="ms-auto flex items-center gap-2">
					<ComponentCodeViewerCopyCodeButton class="me-0" />
				</div>
			</div>
		{/if}
	{/if}
{/if}
