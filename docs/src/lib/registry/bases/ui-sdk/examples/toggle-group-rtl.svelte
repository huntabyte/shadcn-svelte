<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import UnderlineIcon from "@lucide/svelte/icons/underline";
	import * as ToggleGroup from "$lib/registry/bases/ui-sdk/ui/toggle-group/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<ToggleGroup.Root variant="outline" multiple>
		<ToggleGroup.Item value="bold" aria-label="خط عريض">
			<BoldIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="italic" aria-label="خط مائل">
			<ItalicIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="strikethrough" aria-label="خط يتوسط النص">
			<UnderlineIcon />
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</div>
