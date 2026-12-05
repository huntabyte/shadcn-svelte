<script lang="ts">
	import RtlPreviewToolbar from "$lib/components/rtl-preview-toolbar.svelte";
	import SidebarRtl from "$lib/registry/bases/ui-sdk/examples/sidebar-rtl.svelte";
	import { setRtlPreviewLocale, type RtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	let locale = $state<RtlPreviewLocale>("ar");
	setRtlPreviewLocale(() => locale);
</script>

<svelte:head>
	<title>RTL Sidebar – shadcn-svelte</title>
</svelte:head>

<RtlPreviewToolbar bind:locale />
<SidebarRtl />
