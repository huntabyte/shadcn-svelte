<script lang="ts">
	import BoldIcon from "@lucide/svelte/icons/bold";
	import ItalicIcon from "@lucide/svelte/icons/italic";
	import UnderlineIcon from "@lucide/svelte/icons/underline";
	import * as ToggleGroup from "$lib/registry/bases/ui-sdk/ui/toggle-group/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<ToggleGroup.Root variant="outline" multiple>
		<ToggleGroup.Item value="bold" aria-label="Toggle bold">
			<BoldIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="italic" aria-label="Toggle italic">
			<ItalicIcon />
		</ToggleGroup.Item>
		<ToggleGroup.Item value="strikethrough" aria-label="Toggle strikethrough">
			<UnderlineIcon />
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</div>
