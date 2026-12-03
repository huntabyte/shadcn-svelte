<script lang="ts">
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Toggle } from "$lib/registry/bases/ui-sdk/ui/toggle/index.js";
</script>

<div dir="rtl" lang="he" class="w-full max-w-sm">
	<Toggle aria-label="שמירה בסימניות" size="sm" variant="outline">
		<BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
		סימנייה
	</Toggle>
</div>
