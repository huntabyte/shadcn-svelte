<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Toggle } from "$lib/registry/bases/bits-ui/ui/toggle/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Outline">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle variant="outline" aria-label="Toggle italic">
			<IconPlaceholder
				lucide="ItalicIcon"
				tabler="IconItalic"
				hugeicons="TextItalicIcon"
				phosphor="TextItalicIcon"
				remixicon="RiItalic"
			/>
			Italic
		</Toggle>
		<Toggle variant="outline" aria-label="Toggle bold">
			<IconPlaceholder
				lucide="BoldIcon"
				tabler="IconBold"
				hugeicons="TextBoldIcon"
				phosphor="TextBIcon"
				remixicon="RiBold"
			/>
			Bold
		</Toggle>
	</div>
</Example>
