<script lang="ts">
	import { LinkPreview as HoverCardPrimitive } from "bits-ui";
	import { hoverCardDirection } from "./hover-card.svelte";

	let { ref = $bindable(null), ...restProps }: HoverCardPrimitive.TriggerProps = $props();

	hoverCardDirection.connect(() => ref);
</script>

<HoverCardPrimitive.Trigger bind:ref data-slot="hover-card-trigger" {...restProps} />
