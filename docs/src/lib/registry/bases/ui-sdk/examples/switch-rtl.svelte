<script lang="ts">
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { Switch } from "$lib/registry/bases/ui-sdk/ui/switch/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<div class="flex items-center space-x-2">
		<Switch id="airplane-mode" />
		<Label for="airplane-mode">Airplane Mode</Label>
	</div>
</div>
