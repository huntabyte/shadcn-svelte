<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
</script>

<div dir="rtl" lang="ar" class="w-full">
	<div class="flex w-full max-w-md flex-col gap-6">
		<Item.Root variant="outline">
			<Item.Content>
				<Item.Title>عنصر أساسي</Item.Title>
				<Item.Description>عنصر يحتوي على عنوان ووصف.</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">إجراء</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="outline" size="sm">
			{#snippet child({ props })}
				<a href="##" {...props}>
					<Item.Media>
						<BadgeCheckIcon class="size-5" />
					</Item.Media>
					<Item.Content>
						<Item.Title>تم التحقق من ملفك الشخصي.</Item.Title>
					</Item.Content>
					<Item.Actions>
						<ChevronRightIcon class="size-4" />
					</Item.Actions>
				</a>
			{/snippet}
		</Item.Root>
	</div>
</div>
