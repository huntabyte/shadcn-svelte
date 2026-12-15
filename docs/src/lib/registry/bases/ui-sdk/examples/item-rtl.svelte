<script lang="ts">
	import BadgeCheckIcon from "@lucide/svelte/icons/badge-check";
	import ChevronRightIcon from "@lucide/svelte/icons/chevron-right";
	import * as Item from "$lib/registry/bases/ui-sdk/ui/item/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const copyByLocale = {
		en: {
			basic: "Basic item",
			description: "An item with a title and description.",
			action: "Action",
			verified: "Your profile is verified.",
		},
		ar: {
			basic: "عنصر أساسي",
			description: "عنصر يحتوي على عنوان ووصف.",
			action: "إجراء",
			verified: "تم التحقق من ملفك الشخصي.",
		},
		he: {
			basic: "פריט בסיסי",
			description: "פריט עם כותרת ותיאור.",
			action: "פעולה",
			verified: "הפרופיל שלך אומת.",
		},
	};
	const copy = $derived(copyByLocale[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-md">
	<div class="flex w-full max-w-md flex-col gap-6">
		<Item.Root variant="outline">
			<Item.Content>
				<Item.Title>{copy.basic}</Item.Title>
				<Item.Description>{copy.description}</Item.Description>
			</Item.Content>
			<Item.Actions>
				<Button variant="outline" size="sm">{copy.action}</Button>
			</Item.Actions>
		</Item.Root>
		<Item.Root variant="outline" size="sm">
			{#snippet child({ props })}
				<a href="##" {...props}>
					<Item.Media>
						<BadgeCheckIcon class="size-5" />
					</Item.Media>
					<Item.Content>
						<Item.Title>{copy.verified}</Item.Title>
					</Item.Content>
					<Item.Actions>
						<ChevronRightIcon class="size-4 cn-rtl-flip" />
					</Item.Actions>
				</a>
			{/snippet}
		</Item.Root>
	</div>
</div>
