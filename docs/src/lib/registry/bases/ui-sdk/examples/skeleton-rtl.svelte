<script lang="ts">
	import { Skeleton } from "$lib/registry/bases/ui-sdk/ui/skeleton/index.js";
</script>

<div dir="rtl" lang="ar" role="status" class="w-full">
	<span class="sr-only">جارٍ تحميل الملف الشخصي</span>
	<div class="flex items-center gap-4" aria-hidden="true">
		<Skeleton class="size-12 rounded-full" />
		<div class="space-y-2">
			<Skeleton class="h-4 w-[250px]" />
			<Skeleton class="h-4 w-[200px]" />
		</div>
	</div>
</div>
