<script lang="ts">
	import CircleCheckIcon from "@lucide/svelte/icons/circle-check";
	import InfoIcon from "@lucide/svelte/icons/info";
	import * as Alert from "$lib/registry/bases/ui-sdk/ui/alert/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		ar: {
			paymentTitle: "تم الدفع بنجاح",
			paymentDescription: "عُولجت دفعتك بقيمة ٢٩٫٩٩ دولارًا. أُرسل الإيصال إلى بريدك الإلكتروني.",
			featureTitle: "ميزة جديدة متاحة",
			featureDescription: "أضفنا دعم الوضع الداكن. يمكنك تفعيله من إعدادات الحساب.",
		},
		en: {
			paymentTitle: "Payment successful",
			paymentDescription: "Your payment of $29.99 was processed. A receipt was sent to your email.",
			featureTitle: "New feature available",
			featureDescription: "Dark mode is now available. Enable it in your account settings.",
		},
		he: {
			paymentTitle: "התשלום בוצע בהצלחה",
			paymentDescription: "התשלום בסך 29.99 דולר התקבל. קבלה נשלחה לכתובת הדוא״ל שלך.",
			featureTitle: "תכונה חדשה זמינה",
			featureDescription: "מצב כהה זמין כעת. אפשר להפעיל אותו בהגדרות החשבון.",
		},
	};
	const text = $derived(translations[locale()]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-md">
	<div class="grid w-full max-w-md items-start gap-4">
		<Alert.Root>
			<CircleCheckIcon />
			<Alert.Title>{text.paymentTitle}</Alert.Title>
			<Alert.Description>
				{text.paymentDescription}
			</Alert.Description>
		</Alert.Root>
		<Alert.Root>
			<InfoIcon />
			<Alert.Title>{text.featureTitle}</Alert.Title>
			<Alert.Description>{text.featureDescription}</Alert.Description>
		</Alert.Root>
	</div>
</div>
