<script lang="ts">
	import { Button } from "$lib/registry/bases/bits-ui/ui/button/index.js";
	import { setRtlPreviewLocale, type RtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";
	import { cn } from "$lib/utils.js";
	import RtlPreviewToolbar from "./rtl-preview-toolbar.svelte";
	import type { PresetConfig } from "shadcn-svelte/preset";
	import type { Component, Snippet } from "svelte";
	import type { HTMLAttributes } from "svelte/elements";

	let {
		class: className,
		previewClassName,
		align = "center",
		component,
		example,
		children,
		name,
		hideCode = false,
		chromeLessOnMobile = false,
		previewStyle,
		direction,
		sourcePreview,
		...restProps
	}: HTMLAttributes<HTMLElement> & {
		previewClassName?: string;
		direction?: "rtl";
		sourcePreview?: { excerpt: string; path: string };
		align?: "center" | "start" | "end";
		hideCode?: boolean;
		chromeLessOnMobile?: boolean;
		previewStyle?: PresetConfig["style"];
		example?: Snippet;
		component?: Component;
		name: string;
	} = $props();

	let locale = $state<RtlPreviewLocale>("ar");
	setRtlPreviewLocale(() => locale);
	const rtlPreview = $derived(direction === "rtl");

	let codeVisible = $state(false);
</script>

{#snippet ExampleFallback()}
	{#if component}
		{@const Component = component}
		<Component />
	{:else}
		<p class="text-sm text-muted-foreground">
			Component
			<code class="relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
				{name}
			</code>
			not found in registry.
		</p>
	{/if}
{/snippet}

<div
	data-not-typeset
	data-slot="component-preview"
	class={cn(
		"group relative mt-4 mb-12 flex flex-col overflow-hidden rounded-2xl border",
		className
	)}
	{...restProps}
>
	{#if rtlPreview}
		<RtlPreviewToolbar bind:locale />
	{/if}
	<div
		data-slot="preview"
		data-llm-ignore
		lang={rtlPreview ? locale : undefined}
		dir={rtlPreview ? (locale === "en" ? "ltr" : "rtl") : undefined}
	>
		<div
			data-align={align}
			data-chromeless={chromeLessOnMobile}
			class={cn(
				"preview relative flex min-h-72 w-full justify-center p-10 data-[align=center]:items-center data-[align=end]:items-start data-[align=start]:items-start data-[chromeless=true]:h-auto data-[chromeless=true]:p-0 sm:data-[align=end]:items-end",
				previewStyle && `style-${previewStyle}`,
				previewClassName
			)}
		>
			{#if example}
				{@render example()}
			{:else}
				{@render ExampleFallback()}
			{/if}
		</div>
	</div>
	{#if !hideCode}
		<div
			data-slot="code"
			data-code-visible={codeVisible}
			class="relative overflow-hidden **:data-rehype-pretty-code-figure:m-0! **:data-rehype-pretty-code-figure:rounded-t-none **:data-rehype-pretty-code-figure:border-t data-[code-visible=false]:**:data-rehype-pretty-code-figure:max-h-28 data-[code-visible=false]:**:data-rehype-pretty-code-figure:overflow-hidden **:data-[slot=copy-button]:right-4 **:data-[slot=copy-button]:hidden data-[code-visible=true]:**:data-[slot=copy-button]:flex data-[code-visible=true]:[&_pre]:max-h-72"
		>
			{#if rtlPreview && codeVisible}
				<div class="border-t bg-code px-6 py-4 text-sm text-muted-foreground">
					The preview sets its own language and direction. For app-wide RTL, see the
					<a href="/docs/rtl" class="underline underline-offset-4">RTL guide</a>.
				</div>
			{/if}
			{#if codeVisible || sourcePreview === undefined}
				{@render children?.()}
			{:else}
				<pre
					aria-hidden="true"
					data-example-source={sourcePreview.path}
					class="m-0 flex h-28 items-start overflow-hidden border-t bg-code px-4 py-3 text-sm leading-5 text-muted-foreground"><code
						>{sourcePreview.excerpt}</code
					></pre>
			{/if}
			{#if !codeVisible}
				<div class="absolute inset-0 flex items-center justify-center pb-4">
					<div
						class="absolute inset-0"
						style="background: linear-gradient(to top, var(--color-code), color-mix(in oklab, var(--color-code) 60%, transparent), transparent)"
					></div>
					<Button
						type="button"
						size="sm"
						variant="outline"
						class="relative z-10 rounded-lg bg-background text-foreground shadow-none hover:bg-muted dark:bg-background dark:text-foreground dark:hover:bg-muted"
						onclick={() => {
							codeVisible = true;
						}}
					>
						View Code
					</Button>
				</div>
			{/if}
		</div>
	{/if}
</div>
