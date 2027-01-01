<script lang="ts">
	import Metadata from "$lib/components/metadata.svelte";
	import SiteHeader from "$lib/components/site-header.svelte";
	import { useDesignSystem } from "$lib/features/design-system/index.js";
	import { cn } from "$lib/utils.js";
	import ActionMenu from "../components/action-menu.svelte";
	import Customizer from "../components/customizer.svelte";
	import PreviewOverrideProvider from "../components/preview-override-provider.svelte";
	import WelcomeDialog from "../components/welcome-dialog.svelte";
	import { OG_IMAGE_BASE_URL } from "../../../../og/og.js";

	let { children } = $props();

	const designSystem = useDesignSystem();
</script>

<Metadata
	title="New Project"
	description="Build your own shadcn-svelte."
	ogImage={{
		url: `${OG_IMAGE_BASE_URL}/create/og${new URL(designSystem.shareUrl).search}`,
		width: "1200",
		height: "630",
	}}
/>

<ActionMenu>
	<div
		data-slot="layout"
		data-designer
		class={cn(
			"group/layout relative z-10 flex h-svh flex-col overflow-hidden section-soft [--customizer-width:--spacing(48)] [--gap:--spacing(4)] md:[--gap:--spacing(6)] 2xl:[--customizer-width:--spacing(56)]",
			"[--preview-height:calc(100svh-var(--header-height)-2rem-150px)] md:[--preview-height:calc(100svh-var(--header-height)-2rem)]"
		)}
	>
		<SiteHeader />
		<PreviewOverrideProvider>
			<main
				data-slot="designer"
				class="flex min-h-0 flex-1 flex-col gap-(--gap) p-(--gap) pt-[calc(var(--gap)*0.25)] md:flex-row-reverse"
			>
				{@render children?.()}
				<Customizer />
				<WelcomeDialog />
			</main>
		</PreviewOverrideProvider>
	</div>
</ActionMenu>
