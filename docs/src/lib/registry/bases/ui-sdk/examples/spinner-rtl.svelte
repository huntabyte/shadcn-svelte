<script lang="ts">
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";
	import { Spinner } from "$lib/registry/bases/ui-sdk/ui/spinner/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<div class="flex w-full max-w-xs flex-col gap-4 [--radius:1rem]">
		<Item.Root variant="muted">
			<Item.Media>
				<Spinner />
			</Item.Media>
			<Item.Content>
				<Item.Title class="line-clamp-1">جارٍ معالجة الدفع…</Item.Title>
			</Item.Content>
			<Item.Content class="flex-none justify-end">
				<span class="text-sm tabular-nums">١٠٠٫٠٠ دولار</span>
			</Item.Content>
		</Item.Root>
	</div>
</div>
