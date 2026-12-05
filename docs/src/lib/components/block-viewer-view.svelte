<script lang="ts">
	import * as Resizable from "$lib/registry/bases/bits-ui/ui/resizable/index.js";
	import BlockViewerIframe from "./block-viewer-iframe.svelte";
	import { BlockViewerContext } from "./block-viewer.svelte";

	const ctx = BlockViewerContext.get();

	// const iframeHtml = `<iframe title="${ctx.item.name}" src="/view/${ctx.item.name}" height="930" class="bg-background no-scrollbar relative z-20 hidden w-full md:block"></iframe>`;
</script>

<div class="hidden group-data-[view=code]/block-view-wrapper:hidden md:h-(--height) lg:flex">
	<div class="relative grid w-full gap-4">
		<div
			class="absolute inset-0 end-4 bg-[radial-gradient(#d4d4d4_1px,transparent_1px)] bg-size-[20px_20px] dark:bg-[radial-gradient(#404040_1px,transparent_1px)]"
		></div>
		<Resizable.PaneGroup
			direction="horizontal"
			class="relative z-10 after:absolute after:inset-0 after:end-3 after:z-0 after:rounded-xl after:bg-surface/50"
		>
			<Resizable.Pane
				bind:this={ctx.resizablePaneRef}
				class="relative aspect-[4/2.5] overflow-hidden rounded-lg border bg-background md:aspect-auto md:rounded-xl"
				defaultSize={100}
				minSize={30}
			>
				<BlockViewerIframe />
			</Resizable.Pane>
			<Resizable.Handle
				class="relative z-20 hidden w-3 bg-transparent p-0 after:absolute after:end-0 after:top-1/2 after:h-8 after:w-[6px] after:-translate-x-px after:-translate-y-1/2 after:rounded-full after:bg-border after:transition-all after:hover:h-10 md:block"
			/>
			<Resizable.Pane defaultSize={0} minSize={0} />
		</Resizable.PaneGroup>
	</div>
</div>
