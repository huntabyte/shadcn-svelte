<script lang="ts">
	import SearchIcon from "@lucide/svelte/icons/search";
	import * as InputGroup from "$lib/registry/bases/ui-sdk/ui/input-group/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<InputGroup.Root class="max-w-xs">
		<InputGroup.Input placeholder="بحث…" />
		<InputGroup.Addon>
			<SearchIcon />
		</InputGroup.Addon>
		<InputGroup.Addon align="inline-end">١٢ نتيجة</InputGroup.Addon>
	</InputGroup.Root>
</div>
