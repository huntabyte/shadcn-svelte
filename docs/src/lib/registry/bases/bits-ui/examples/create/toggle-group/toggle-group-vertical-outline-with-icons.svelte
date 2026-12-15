<script lang="ts">
	import * as ToggleGroup from "$lib/registry/bases/bits-ui/ui/toggle-group/index.js";
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="Vertical Outline With Icons">
	<ToggleGroup.Root variant="outline" type="multiple" orientation="vertical" size="sm">
		<ToggleGroup.Item value="bold" aria-label="Toggle bold">
			<IconPlaceholder
				lucide="BoldIcon"
				tabler="IconBold"
				hugeicons="TextBoldIcon"
				phosphor="TextBIcon"
				remixicon="RiBold"
			/>
		</ToggleGroup.Item>
		<ToggleGroup.Item value="italic" aria-label="Toggle italic">
			<IconPlaceholder
				lucide="ItalicIcon"
				tabler="IconItalic"
				hugeicons="TextItalicIcon"
				phosphor="TextItalicIcon"
				remixicon="RiItalic"
			/>
		</ToggleGroup.Item>
		<ToggleGroup.Item value="underline" aria-label="Toggle underline">
			<IconPlaceholder
				lucide="UnderlineIcon"
				tabler="IconUnderline"
				hugeicons="TextUnderlineIcon"
				phosphor="TextUnderlineIcon"
				remixicon="RiUnderline"
			/>
		</ToggleGroup.Item>
	</ToggleGroup.Root>
</Example>
