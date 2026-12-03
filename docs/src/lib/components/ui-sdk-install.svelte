<script lang="ts">
	import { getUiSdkRegistryUrl } from "$lib/component-docs.js";
	import PMAddComp from "./pm-add-comp.svelte";

	let { name }: { name: string } = $props();
</script>

<PMAddComp name={getUiSdkRegistryUrl(name)} />
