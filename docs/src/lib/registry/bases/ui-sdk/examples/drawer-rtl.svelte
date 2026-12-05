<script lang="ts">
	import * as Drawer from "$lib/registry/bases/ui-sdk/ui/drawer/index.js";
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				standard: "Standard delivery",
				standardDescription: "In 25–35 minutes",
				early: "5:00–5:15 PM",
				earlyDescription: "Preparation starts at 4:45 PM",
				late: "6:00–6:15 PM",
				lateDescription: "A convenient time after work",
				open: "Choose a delivery slot",
				title: "Choose a delivery time",
				description: "We’ll prepare your order as soon as possible.",
				slots: "Delivery time slots",
				confirm: "Confirm delivery time",
				cancel: "Cancel",
			},
			ar: {
				standard: "توصيل قياسي",
				standardDescription: "خلال ٢٥ إلى ٣٥ دقيقة",
				early: "٥:٠٠ – ٥:١٥ مساءً",
				earlyDescription: "يبدأ التحضير الساعة ٤:٤٥",
				late: "٦:٠٠ – ٦:١٥ مساءً",
				lateDescription: "موعد مناسب بعد انتهاء العمل",
				open: "اختر موعد التوصيل",
				title: "اختر وقت التوصيل",
				description: "سنجهز طلبك في أقرب وقت ممكن.",
				slots: "مواعيد التوصيل",
				confirm: "تأكيد وقت التوصيل",
				cancel: "إلغاء",
			},
			he: {
				standard: "משלוח רגיל",
				standardDescription: "תוך 25–35 דקות",
				early: "17:00–17:15",
				earlyDescription: "ההכנה מתחילה ב־16:45",
				late: "18:00–18:15",
				lateDescription: "שעה נוחה אחרי העבודה",
				open: "בחירת מועד משלוח",
				title: "בחירת שעת משלוח",
				description: "נכין את ההזמנה בהקדם האפשרי.",
				slots: "מועדי משלוח",
				confirm: "אישור שעת המשלוח",
				cancel: "ביטול",
			},
		}[locale()]
	);

	const slots = $derived([
		{ value: "standard", label: text.standard, description: text.standardDescription },
		{ value: "early", label: text.early, description: text.earlyDescription },
		{ value: "late", label: text.late, description: text.lateDescription },
	]);
	let open = $state(false);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-fit">
	<Drawer.Root bind:open showSwipeHandle>
		<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>{text.open}</Drawer.Trigger>
		<Drawer.Content>
			<Drawer.Header>
				<Drawer.Title>{text.title}</Drawer.Title>
				<Drawer.Description>{text.description}</Drawer.Description>
			</Drawer.Header>
			<RadioGroup.Root aria-label={text.slots} defaultValue="standard" class="px-4">
				{#each slots as slot (slot.value)}
					<div class="flex items-center gap-3 rounded-md border p-3">
						<RadioGroup.Item value={slot.value} id={`rtl-delivery-${slot.value}`} />
						<Label for={`rtl-delivery-${slot.value}`} class="grid gap-1">
							<span>{slot.label}</span>
							<span class="text-xs text-muted-foreground">{slot.description}</span>
						</Label>
					</div>
				{/each}
			</RadioGroup.Root>
			<Drawer.Footer>
				<Button onclick={() => (open = false)}>{text.confirm}</Button>
				<Drawer.Close class={buttonVariants({ variant: "outline" })}>{text.cancel}</Drawer.Close>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
</div>
