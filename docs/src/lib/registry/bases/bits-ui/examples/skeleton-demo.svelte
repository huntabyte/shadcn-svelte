<script lang="ts">
	import { Skeleton } from "$lib/registry/bases/bits-ui/ui/skeleton/index.js";
</script>

<div class="flex items-center gap-4">
	<Skeleton class="size-12 rounded-full" />
	<div class="space-y-2">
		<Skeleton class="h-4 w-[250px]" />
		<Skeleton class="h-4 w-[200px]" />
	</div>
</div>
