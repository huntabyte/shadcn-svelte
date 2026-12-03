<script lang="ts">
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div dir="rtl" class="w-full">
	<div class="flex gap-2">
		<Checkbox id="terms" />
		<Label for="terms">Accept terms and conditions</Label>
	</div>
</div>
