<script lang="ts">
	import { Dialog as DialogPrimitive } from "bits-ui";
	import { dialogDirection } from "./dialog.svelte";

	let {
		ref = $bindable(null),
		type = "button",
		...restProps
	}: DialogPrimitive.TriggerProps = $props();

	dialogDirection.connect(() => ref);
</script>

<DialogPrimitive.Trigger bind:ref data-slot="dialog-trigger" {type} {...restProps} />
