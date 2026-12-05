<script lang="ts">
	import { AlertDialog as AlertDialogPrimitive } from "bits-ui";
	import { alertDialogDirection } from "./alert-dialog.svelte";

	let { ref = $bindable(null), ...restProps }: AlertDialogPrimitive.TriggerProps = $props();

	alertDialogDirection.connect(() => ref);
</script>

<AlertDialogPrimitive.Trigger bind:ref data-slot="alert-dialog-trigger" {...restProps} />
