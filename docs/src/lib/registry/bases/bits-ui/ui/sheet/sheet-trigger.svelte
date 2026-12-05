<script lang="ts">
	import { Dialog as SheetPrimitive } from "bits-ui";
	import { sheetDirection } from "./sheet.svelte";

	let { ref = $bindable(null), ...restProps }: SheetPrimitive.TriggerProps = $props();

	sheetDirection.connect(() => ref);
</script>

<SheetPrimitive.Trigger bind:ref data-slot="sheet-trigger" {...restProps} />
