<script lang="ts">
	import IconPlaceholder from "$lib/components/icon-placeholder/icon-placeholder.svelte";
	import { Toggle } from "$lib/registry/bases/bits-ui/ui/toggle/index.js";
	import Example from "../../../../../../../routes/(app)/(layout)/(create)/components/example.svelte";
</script>

<Example title="With Icon">
	<div class="flex flex-wrap items-center gap-2">
		<Toggle aria-label="Toggle bookmark" pressed>
			<IconPlaceholder
				lucide="BookmarkIcon"
				tabler="IconBookmark"
				hugeicons="BookmarkIcon"
				phosphor="BookmarkIcon"
				remixicon="RiBookmarkLine"
				class="group-data-[state=on]/toggle:fill-accent-foreground"
			/>
		</Toggle>
		<Toggle variant="outline" aria-label="Toggle bookmark outline">
			<IconPlaceholder
				lucide="BookmarkIcon"
				tabler="IconBookmark"
				hugeicons="BookmarkIcon"
				phosphor="BookmarkIcon"
				remixicon="RiBookmarkLine"
				class="group-data-[state=on]/toggle:fill-accent-foreground"
			/>
			Bookmark
		</Toggle>
	</div>
</Example>
