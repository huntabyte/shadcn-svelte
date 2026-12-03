<script lang="ts">
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<RadioGroup.Root aria-label="كثافة العرض" defaultValue="comfortable" class="w-fit">
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="default" id="rtl-spacing-1" />
			<Label for="rtl-spacing-1">افتراضي</Label>
		</div>
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="comfortable" id="rtl-spacing-2" />
			<Label for="rtl-spacing-2">مريح</Label>
		</div>
		<div class="flex items-center gap-3">
			<RadioGroup.Item value="compact" id="rtl-spacing-3" />
			<Label for="rtl-spacing-3">مضغوط</Label>
		</div>
	</RadioGroup.Root>
</div>
