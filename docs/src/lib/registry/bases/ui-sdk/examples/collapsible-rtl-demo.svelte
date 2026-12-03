<script lang="ts">
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";

	let isOpen = $state(false);
</script>

<div dir="rtl" lang="ar" class="w-full">
	<Collapsible.Root bind:open={isOpen} class="flex w-[350px] flex-col gap-2">
		<div class="flex items-center justify-between gap-4 px-4">
			<h4 class="text-sm font-semibold">الطلب رقم ٤١٨٩</h4>
			<Collapsible.Trigger>
				{#snippet render({ props })}
					<Button {...props} variant="ghost" size="icon" class="size-8">
						<ChevronsUpDownIcon />
						<span class="sr-only">عرض تفاصيل الطلب</span>
					</Button>
				{/snippet}
			</Collapsible.Trigger>
		</div>
		<div class="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
			<span class="text-muted-foreground">الحالة</span>
			<span class="font-medium">تم الشحن</span>
		</div>
		<Collapsible.Content class="flex flex-col gap-2">
			<div class="rounded-md border px-4 py-2 text-sm">
				<p class="font-medium">عنوان الشحن</p>
				<p class="text-muted-foreground">١٠٠ شارع السوق، سان فرانسيسكو</p>
			</div>
			<div class="rounded-md border px-4 py-2 text-sm">
				<p class="font-medium">المنتجات</p>
				<p class="text-muted-foreground">سماعتان للاستوديو</p>
			</div>
		</Collapsible.Content>
	</Collapsible.Root>
</div>
