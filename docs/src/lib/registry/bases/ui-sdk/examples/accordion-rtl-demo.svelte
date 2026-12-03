<script lang="ts">
	import * as Accordion from "$lib/registry/bases/ui-sdk/ui/accordion/index.js";

	const questions = [
		{
			id: "password",
			title: "كيف أعيد تعيين كلمة المرور؟",
			answer:
				"اختر «نسيت كلمة المرور» في صفحة تسجيل الدخول، ثم أدخل بريدك الإلكتروني لتلقي رابط إعادة التعيين.",
		},
		{
			id: "subscription",
			title: "هل يمكنني تغيير خطة اشتراكي؟",
			answer: "يمكنك تغيير خطتك من إعدادات الحساب. يسري التغيير في دورة الفوترة التالية.",
		},
		{
			id: "payment",
			title: "ما طرق الدفع المتاحة؟",
			answer: "نقبل بطاقات الائتمان الرئيسية والتحويلات المصرفية.",
		},
	];
</script>

<div dir="rtl" lang="ar" class="w-full max-w-lg">
	<Accordion.Root defaultValue={["password"]}>
		{#each questions as question (question.id)}
			<Accordion.Item value={question.id}>
				<Accordion.Trigger>{question.title}</Accordion.Trigger>
				<Accordion.Content>{question.answer}</Accordion.Content>
			</Accordion.Item>
		{/each}
	</Accordion.Root>
</div>
