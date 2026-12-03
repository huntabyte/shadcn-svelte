<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import BookmarkIcon from "@lucide/svelte/icons/bookmark";
	import { Badge } from "$lib/registry/bases/bits-ui/ui/badge/index.js";
</script>

<div class="flex flex-wrap gap-2">
	<Badge variant="secondary">
		<BadgeCheckIcon data-icon="inline-start" />
		Verified
	</Badge>
	<Badge variant="outline">
		Bookmark
		<BookmarkIcon data-icon="inline-end" />
	</Badge>
</div>
