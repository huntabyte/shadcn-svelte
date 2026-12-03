<script lang="ts">
	import * as Accordion from "$lib/registry/bases/ui-sdk/ui/accordion/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			password: "How do I reset my password?",
			reset:
				"Choose Forgot password on the sign-in page and enter your email to receive a reset link.",
			subscription: "Can I change my subscription plan?",
			changePlan:
				"Change your plan in account settings. The change takes effect on your next billing cycle.",
			payment: "Which payment methods are available?",
			methods: "We accept major credit cards and bank transfers.",
		},
		ar: {
			password: "كيف أعيد تعيين كلمة المرور؟",
			reset:
				"اختر «نسيت كلمة المرور» في صفحة تسجيل الدخول، ثم أدخل بريدك الإلكتروني لتلقي رابط إعادة التعيين.",
			subscription: "هل يمكنني تغيير خطة اشتراكي؟",
			changePlan: "يمكنك تغيير خطتك من إعدادات الحساب. يسري التغيير في دورة الفوترة التالية.",
			payment: "ما طرق الدفع المتاحة؟",
			methods: "نقبل بطاقات الائتمان الرئيسية والتحويلات المصرفية.",
		},
		he: {
			password: "איך מאפסים את הסיסמה?",
			reset: "בחרו באפשרות איפוס סיסמה בדף הכניסה והזינו כתובת דוא״ל לקבלת קישור לאיפוס.",
			subscription: "האם אפשר לשנות את תוכנית המינוי?",
			changePlan: "אפשר לשנות את התוכנית בהגדרות החשבון. השינוי ייכנס לתוקף במחזור החיוב הבא.",
			payment: "אילו אמצעי תשלום זמינים?",
			methods: "אנו מקבלים כרטיסי אשראי נפוצים והעברות בנקאיות.",
		},
	};
	const t = $derived(translations[locale()]);

	const questions = $derived([
		{
			id: "password",
			title: t.password,
			answer: t.reset,
		},
		{
			id: "subscription",
			title: t.subscription,
			answer: t.changePlan,
		},
		{
			id: "payment",
			title: t.payment,
			answer: t.methods,
		},
	]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-lg">
	<Accordion.Root defaultValue={["password"]}>
		{#each questions as question (question.id)}
			<Accordion.Item value={question.id}>
				<Accordion.Trigger>{question.title}</Accordion.Trigger>
				<Accordion.Content>{question.answer}</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</div>
