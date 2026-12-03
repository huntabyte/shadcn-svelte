<script lang="ts">
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Toggle } from "$lib/registry/bases/ui-sdk/ui/toggle/index.js";
</script>

<div dir="rtl" class="w-full max-w-sm">
	<Toggle aria-label="Toggle bookmark" size="sm" variant="outline">
		<BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
		Bookmark
	</Toggle>
</div>
