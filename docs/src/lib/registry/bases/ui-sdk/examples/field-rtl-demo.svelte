<script lang="ts">
	import * as Field from "$lib/registry/bases/ui-sdk/ui/field/index.js";
	import * as Select from "$lib/registry/bases/ui-sdk/ui/select/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { Checkbox } from "$lib/registry/bases/ui-sdk/ui/checkbox/index.js";
	import { Input } from "$lib/registry/bases/ui-sdk/ui/input/index.js";
	import { Textarea } from "$lib/registry/bases/ui-sdk/ui/textarea/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				payment: "Payment method",
				secure: "All transactions are secure and encrypted.",
				cardName: "Name on card",
				namePlaceholder: "Layla Mansour",
				cardNumber: "Card number",
				cardDescription: "Enter your 16-digit card number.",
				month: "Month",
				monthPlaceholder: "MM",
				year: "Year",
				yearPlaceholder: "YYYY",
				cvv: "Security code",
				billing: "Billing address",
				billingDescription: "The address associated with your payment method.",
				sameAddress: "Same as shipping address",
				comments: "Comments",
				commentsPlaceholder: "Add any additional comments",
				submit: "Submit",
				cancel: "Cancel",
			},
			ar: {
				payment: "طريقة الدفع",
				secure: "جميع المعاملات آمنة ومشفّرة",
				cardName: "الاسم على البطاقة",
				namePlaceholder: "ليلى منصور",
				cardNumber: "رقم البطاقة",
				cardDescription: "أدخل رقم البطاقة المكوّن من ١٦ رقمًا",
				month: "الشهر",
				monthPlaceholder: "ش.ش.",
				year: "السنة",
				yearPlaceholder: "س.س.س.س.",
				cvv: "رمز التحقق",
				billing: "عنوان الفوترة",
				billingDescription: "عنوان الفوترة المرتبط بطريقة الدفع",
				sameAddress: "نفس عنوان الشحن",
				comments: "تعليقات",
				commentsPlaceholder: "أضف أي تعليقات إضافية",
				submit: "إرسال",
				cancel: "إلغاء",
			},
			he: {
				payment: "אמצעי תשלום",
				secure: "כל העסקאות מאובטחות ומוצפנות.",
				cardName: "שם בעל הכרטיס",
				namePlaceholder: "ליילה מנסור",
				cardNumber: "מספר הכרטיס",
				cardDescription: "הזינו את מספר הכרטיס בן 16 הספרות.",
				month: "חודש",
				monthPlaceholder: "ח.ח.",
				year: "שנה",
				yearPlaceholder: "ש.ש.ש.ש.",
				cvv: "קוד אבטחה",
				billing: "כתובת לחיוב",
				billingDescription: "הכתובת המשויכת לאמצעי התשלום.",
				sameAddress: "זהה לכתובת למשלוח",
				comments: "הערות",
				commentsPlaceholder: "הוספת הערות נוספות",
				submit: "שליחה",
				cancel: "ביטול",
			},
		}[locale()]
	);

	const months = $derived(
		Array.from({ length: 12 }, (_, index) => ({
			label: new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale(), {
				minimumIntegerDigits: 2,
			}).format(index + 1),
			value: String(index + 1).padStart(2, "0"),
		}))
	);
	const years = $derived(
		Array.from({ length: 6 }, (_, index) => ({
			label: new Intl.NumberFormat(locale() === "ar" ? "ar-EG" : locale(), {
				useGrouping: false,
			}).format(2024 + index),
			value: String(2024 + index),
		}))
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-md py-6">
	<div class="w-full max-w-md">
		<form>
			<Field.Group>
				<Field.Set>
					<Field.Legend>{text.payment}</Field.Legend>
					<Field.Description>{text.secure}</Field.Description>
					<Field.Group>
						<Field.Field>
							<Field.Label for="checkout-7j9-card-name-43j-rtl">{text.cardName}</Field.Label>
							<Input
								id="checkout-7j9-card-name-43j-rtl"
								placeholder={text.namePlaceholder}
								required
							/>
						</Field.Field>
						<Field.Field>
							<Field.Label for="checkout-7j9-card-number-uw1-rtl">{text.cardNumber}</Field.Label>
							<Input
								id="checkout-7j9-card-number-uw1-rtl"
								placeholder="1234 5678 9012 3456"
								required
							/>
							<Field.Description>{text.cardDescription}</Field.Description>
						</Field.Field>
						<div class="grid grid-cols-3 gap-4">
							<Field.Field>
								<Field.Label id="checkout-exp-month-ts6-rtl-label" for="checkout-exp-month-ts6-rtl"
									>{text.month}</Field.Label
								>
								<Select.Root items={months} placeholder={text.monthPlaceholder}>
									<Select.Trigger
										id="checkout-exp-month-ts6-rtl"
										aria-labelledby="checkout-exp-month-ts6-rtl-label"
									>
										<Select.Value />
									</Select.Trigger>
									<Select.Content>
										<Select.Group aria-label={text.month}>
											{#each months as item (item.value)}
												<Select.Item value={item.value} label={item.label}>
													{item.label}
												</Select.Item>
											{/each}
										</Select.Group>
									</Select.Content>
								</Select.Root>
							</Field.Field>
							<Field.Field>
								<Field.Label
									id="checkout-7j9-exp-year-f59-rtl-label"
									for="checkout-7j9-exp-year-f59-rtl">{text.year}</Field.Label
								>
								<Select.Root items={years} placeholder={text.yearPlaceholder}>
									<Select.Trigger
										id="checkout-7j9-exp-year-f59-rtl"
										aria-labelledby="checkout-7j9-exp-year-f59-rtl-label"
									>
										<Select.Value />
									</Select.Trigger>
									<Select.Content>
										<Select.Group aria-label={text.year}>
											{#each years as item (item.value)}
												<Select.Item value={item.value} label={item.label}>
													{item.label}
												</Select.Item>
											{/each}
										</Select.Group>
									</Select.Content>
								</Select.Root>
							</Field.Field>
							<Field.Field>
								<Field.Label for="checkout-7j9-cvv-rtl">{text.cvv}</Field.Label>
								<Input id="checkout-7j9-cvv-rtl" placeholder="123" required />
							</Field.Field>
						</div>
					</Field.Group>
				</Field.Set>
				<Field.Separator />
				<Field.Set>
					<Field.Legend>{text.billing}</Field.Legend>
					<Field.Description>{text.billingDescription}</Field.Description>
					<Field.Group>
						<Field.Field orientation="horizontal">
							<Checkbox id="checkout-7j9-same-as-shipping-wgm-rtl" checked={true} />
							<Field.Label for="checkout-7j9-same-as-shipping-wgm-rtl" class="font-normal">
								{text.sameAddress}
							</Field.Label>
						</Field.Field>
					</Field.Group>
				</Field.Set>
				<Field.Set>
					<Field.Group>
						<Field.Field>
							<Field.Label for="checkout-7j9-optional-comments-rtl">{text.comments}</Field.Label>
							<Textarea
								id="checkout-7j9-optional-comments-rtl"
								placeholder={text.commentsPlaceholder}
								class="resize-none"
							/>
						</Field.Field>
					</Field.Group>
				</Field.Set>
				<Field.Field orientation="horizontal">
					<Button type="submit">{text.submit}</Button>
					<Button variant="outline" type="button">{text.cancel}</Button>
				</Field.Field>
			</Field.Group>
		</form>
	</div>
</div>
