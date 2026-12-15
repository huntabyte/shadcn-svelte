<script lang="ts">
	import ChevronsUpDownIcon from "@lucide/svelte/icons/chevrons-up-down";
	import * as Collapsible from "$lib/registry/bases/ui-sdk/ui/collapsible/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				order: "Order #4189",
				details: "Show order details",
				status: "Status",
				shipped: "Shipped",
				address: "Shipping address",
				location: "100 Market Street, San Francisco",
				products: "Products",
				headphones: "Two studio headphones",
			},
			ar: {
				order: "الطلب رقم ٤١٨٩",
				details: "عرض تفاصيل الطلب",
				status: "الحالة",
				shipped: "تم الشحن",
				address: "عنوان الشحن",
				location: "١٠٠ شارع السوق، سان فرانسيسكو",
				products: "المنتجات",
				headphones: "سماعتان للاستوديو",
			},
			he: {
				order: "הזמנה מס׳ 4189",
				details: "הצגת פרטי ההזמנה",
				status: "סטטוס",
				shipped: "נשלח",
				address: "כתובת למשלוח",
				location: "רחוב מרקט 100, סן פרנסיסקו",
				products: "מוצרים",
				headphones: "שתי אוזניות אולפן",
			},
		}[locale()]
	);

	let isOpen = $state(false);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-[350px]">
	<Collapsible.Root bind:open={isOpen} class="flex w-full flex-col gap-2">
		<div class="flex items-center justify-between gap-4 px-4">
			<h4 class="text-sm font-semibold">{text.order}</h4>
			<Collapsible.Trigger>
				{#snippet render({ props })}
					<Button {...props} variant="ghost" size="icon" class="size-8">
						<ChevronsUpDownIcon />
						<span class="sr-only">{text.details}</span>
					</Button>
				{/snippet}
			</Collapsible.Trigger>
		</div>
		<div class="flex items-center justify-between rounded-md border px-4 py-2 text-sm">
			<span class="text-muted-foreground">{text.status}</span>
			<span class="font-medium">{text.shipped}</span>
		</div>
		<Collapsible.Content class="flex flex-col gap-2">
			<div class="rounded-md border px-4 py-2 text-sm">
				<p class="font-medium">{text.address}</p>
				<p class="text-muted-foreground">{text.location}</p>
			</div>
			<div class="rounded-md border px-4 py-2 text-sm">
				<p class="font-medium">{text.products}</p>
				<p class="text-muted-foreground">{text.headphones}</p>
			</div>
		</Collapsible.Content>
	</Collapsible.Root>
</div>
