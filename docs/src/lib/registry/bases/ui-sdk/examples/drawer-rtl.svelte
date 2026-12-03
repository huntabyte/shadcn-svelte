<script lang="ts">
	import * as Drawer from "$lib/registry/bases/ui-sdk/ui/drawer/index.js";
	import * as RadioGroup from "$lib/registry/bases/ui-sdk/ui/radio-group/index.js";
	import { Button, buttonVariants } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Label } from "$lib/registry/bases/ui-sdk/ui/label/index.js";

	const slots = [
		{ value: "standard", label: "توصيل قياسي", description: "خلال ٢٥ إلى ٣٥ دقيقة" },
		{ value: "early", label: "٥:٠٠ – ٥:١٥ مساءً", description: "يبدأ التحضير الساعة ٤:٤٥" },
		{ value: "late", label: "٦:٠٠ – ٦:١٥ مساءً", description: "موعد مناسب بعد انتهاء العمل" },
	];
	let open = $state(false);
</script>

<div dir="rtl" lang="ar" class="w-fit">
	<Drawer.Root bind:open showSwipeHandle>
		<Drawer.Trigger class={buttonVariants({ variant: "outline" })}>اختر موعد التوصيل</Drawer.Trigger
		>
		<Drawer.Content>
			<Drawer.Header>
				<Drawer.Title>اختر وقت التوصيل</Drawer.Title>
				<Drawer.Description>سنجهز طلبك في أقرب وقت ممكن.</Drawer.Description>
			</Drawer.Header>
			<RadioGroup.Root aria-label="مواعيد التوصيل" defaultValue="standard" class="px-4">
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
				<Button onclick={() => (open = false)}>تأكيد وقت التوصيل</Button>
				<Drawer.Close class={buttonVariants({ variant: "outline" })}>إلغاء</Drawer.Close>
			</Drawer.Footer>
		</Drawer.Content>
	</Drawer.Root>
</div>
