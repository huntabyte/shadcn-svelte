<script lang="ts">
	import { page } from "$app/state";
	import { getUiSdkRegistryUrl } from "$lib/component-docs.js";
	import ComponentSource from "./component-source.svelte";
	import InstallTabs from "./install-tabs.svelte";
	import PMAddComp from "./pm-add-comp.svelte";
	import PMInstall from "./pm-install.svelte";
	import Step from "./step.svelte";
	import Steps from "./steps.svelte";
	import type { HighlightedBlock } from "../../routes/api/block/[block]/+server.js";

	let { name }: { name: string } = $props();
	const item = $derived(page.data.viewerData as HighlightedBlock | null | undefined);
	const dependencies = $derived(item?.dependencies ?? []);
	const registryDependencies = $derived(
		(item?.registryDependencies ?? []).map((dependency) =>
			getUiSdkRegistryUrl(dependency.replace(/^\.\//, "").replace(/\.json$/, ""))
		)
	);
</script>

{#if item?.name === name}
	<InstallTabs>
		{#snippet cli()}
			<PMAddComp name={getUiSdkRegistryUrl(name)} />
		{/snippet}
		{#snippet manual()}
			<Steps>
				{#if dependencies.length}
					<Step>Install the package dependencies.</Step>
					<PMInstall command={dependencies.join(" ")} />
				{/if}
				{#if registryDependencies.length}
					<Step>Install the related UI SDK registry items.</Step>
					<PMAddComp name={registryDependencies.join(" ")} />
				{/if}
				<Step>Copy the following files into your configured UI directory.</Step>
				<ComponentSource {item} allowSidebar />
				<Step>Update the import paths to match your project aliases.</Step>
				<Step>Add <code>@layer ui-sdk;</code> before the imports in your global stylesheet.</Step>
			</Steps>
		{/snippet}
	</InstallTabs>
{:else}
	<PMAddComp name={getUiSdkRegistryUrl(name)} />
{/if}
