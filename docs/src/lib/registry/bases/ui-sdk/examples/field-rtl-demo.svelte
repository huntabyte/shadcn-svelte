<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";

	const months = [
		{ label: "٠١", value: "01" },
		{ label: "٠٢", value: "02" },
		{ label: "٠٣", value: "03" },
		{ label: "٠٤", value: "04" },
		{ label: "٠٥", value: "05" },
		{ label: "٠٦", value: "06" },
		{ label: "٠٧", value: "07" },
		{ label: "٠٨", value: "08" },
		{ label: "٠٩", value: "09" },
		{ label: "١٠", value: "10" },
		{ label: "١١", value: "11" },
		{ label: "١٢", value: "12" },
	];

	const years = [
		{ label: "٢٠٢٤", value: "2024" },
		{ label: "٢٠٢٥", value: "2025" },
		{ label: "٢٠٢٦", value: "2026" },
		{ label: "٢٠٢٧", value: "2027" },
		{ label: "٢٠٢٨", value: "2028" },
		{ label: "٢٠٢٩", value: "2029" },
	];
</script>

<div dir="rtl" lang="ar" class="w-full">
	<div class="w-full max-w-md">
		<form>
			<Field.Group>
				<Field.Set>
					<Field.Legend>طريقة الدفع</Field.Legend>
					<Field.Description>جميع المعاملات آمنة ومشفّرة</Field.Description>
					<Field.Group>
						<Field.Field>
							<Field.Label for="checkout-7j9-card-name-43j-rtl">الاسم على البطاقة</Field.Label>
							<Input id="checkout-7j9-card-name-43j-rtl" placeholder="ليلى منصور" required />
						</Field.Field>
						<Field.Field>
							<Field.Label for="checkout-7j9-card-number-uw1-rtl">رقم البطاقة</Field.Label>
							<Input
								id="checkout-7j9-card-number-uw1-rtl"
								placeholder="1234 5678 9012 3456"
								required
							/>
							<Field.Description>أدخل رقم البطاقة المكوّن من ١٦ رقمًا</Field.Description>
						</Field.Field>
						<div class="grid grid-cols-3 gap-4">
							<Field.Field>
								<Field.Label for="checkout-exp-month-ts6-rtl">الشهر</Field.Label>
								<Select.Root items={months} placeholder="ش.ش.">
									<Select.Trigger id="checkout-exp-month-ts6-rtl">
										<Select.Value />
									</Select.Trigger>
									<Select.Content>
										<Select.List>
											{#each months as item (item.value)}
												<Select.Item value={item.value} label={item.label}>
													{item.label}
												</Select.Item>
											{/each}
										</Select.List>
									</Select.Content>
								</Select.Root>
							</Field.Field>
							<Field.Field>
								<Field.Label for="checkout-7j9-exp-year-f59-rtl">السنة</Field.Label>
								<Select.Root items={years} placeholder="س.س.س.س.">
									<Select.Trigger id="checkout-7j9-exp-year-f59-rtl">
										<Select.Value />
									</Select.Trigger>
									<Select.Content>
										<Select.List>
											{#each years as item (item.value)}
												<Select.Item value={item.value} label={item.label}>
													{item.label}
												</Select.Item>
											{/each}
										</Select.List>
									</Select.Content>
								</Select.Root>
							</Field.Field>
							<Field.Field>
								<Field.Label for="checkout-7j9-cvv-rtl">رمز التحقق</Field.Label>
								<Input id="checkout-7j9-cvv-rtl" placeholder="123" required />
							</Field.Field>
						</div>
					</Field.Group>
				</Field.Set>
				<Field.Separator />
				<Field.Set>
					<Field.Legend>عنوان الفوترة</Field.Legend>
					<Field.Description>عنوان الفوترة المرتبط بطريقة الدفع</Field.Description>
					<Field.Group>
						<Field.Field orientation="horizontal">
							<Checkbox id="checkout-7j9-same-as-shipping-wgm-rtl" checked={true} />
							<Field.Label for="checkout-7j9-same-as-shipping-wgm-rtl" class="font-normal">
								نفس عنوان الشحن
							</Field.Label>
						</Field.Field>
					</Field.Group>
				</Field.Set>
				<Field.Set>
					<Field.Group>
						<Field.Field>
							<Field.Label for="checkout-7j9-optional-comments-rtl">تعليقات</Field.Label>
							<Textarea
								id="checkout-7j9-optional-comments-rtl"
								placeholder="أضف أي تعليقات إضافية"
								class="resize-none"
							/>
						</Field.Field>
					</Field.Group>
				</Field.Set>
				<Field.Field orientation="horizontal">
					<Button type="submit">إرسال</Button>
					<Button variant="outline" type="button">إلغاء</Button>
				</Field.Field>
			</Field.Group>
		</form>
	</div>
</div>
