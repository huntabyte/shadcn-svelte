<script lang="ts">
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			title: "The tax on laughter",
			intro: "Long ago, a king found his treasury nearly empty and decided to tax jokes.",
			plan: "The king's plan",
			announcement: "The king announced a fee for anyone who laughed or told a joke.",
			quote: "“If everyone enjoys a joke, everyone can pay for it.”",
			fees: "The fees",
			pun: "Pun · 5 gold coins",
			short: "Short joke · 10 gold coins",
			long: "Long joke · 20 gold coins",
			ending:
				"The court jester brought laughter back to town, and the people began telling stories again.",
		},
		ar: {
			title: "حكاية ضريبة الضحك",
			intro: "في قديم الزمان، وجد ملك أن خزانة مملكته تكاد تفرغ. فقرر أن يفرض ضريبة على النكات.",
			plan: "خطة الملك",
			announcement: "أعلن الملك عن رسوم جديدة على كل من يضحك أو يروي طرفة.",
			quote: "«ما دام الجميع يستمتع بالطرفة، فليدفعوا ثمنها.»",
			fees: "رسوم الضريبة",
			pun: "التورية: ٥ قطع ذهبية",
			short: "النكتة القصيرة: ١٠ قطع ذهبية",
			long: "النكتة الطويلة: ٢٠ قطعة ذهبية",
			ending: "لكن مهرّج القصر أعاد الضحك إلى المدينة، فعاد الناس يروون الحكايات من جديد.",
		},
		he: {
			title: "המס על הצחוק",
			intro: "לפני שנים רבות גילה מלך שקופתו כמעט ריקה והחליט להטיל מס על בדיחות.",
			plan: "תוכנית המלך",
			announcement: "המלך הכריז על תשלום לכל מי שצוחק או מספר בדיחה.",
			quote: "״אם כולם נהנים מהבדיחה, כולם יכולים לשלם עליה.״",
			fees: "התעריפים",
			pun: "משחק מילים · 5 מטבעות זהב",
			short: "בדיחה קצרה · 10 מטבעות זהב",
			long: "בדיחה ארוכה · 20 מטבעות זהב",
			ending: "ליצן החצר החזיר את הצחוק לעיר, ואנשיה חזרו לספר סיפורים.",
		},
	};
	const t = $derived(translations[locale()]);
</script>

<article dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="max-w-lg text-start">
	<h1 class="text-4xl font-extrabold tracking-tight text-balance">{t.title}</h1>
	<p class="mt-6 text-xl leading-7 text-muted-foreground">
		{t.intro}
	</p>
	<h2 class="mt-10 border-b pb-2 text-3xl font-semibold tracking-tight">{t.plan}</h2>
	<p class="mt-6 leading-7">{t.announcement}</p>
	<blockquote class="mt-6 border-s-2 ps-6 italic">
		{t.quote}
	</blockquote>
	<h3 class="mt-8 text-2xl font-semibold tracking-tight">{t.fees}</h3>
	<ul class="my-6 ms-6 list-disc">
		<li class="mt-2">{t.pun}</li>
		<li class="mt-2">{t.short}</li>
		<li class="mt-2">{t.long}</li>
	</ul>
	<p class="mt-6 leading-7">
		{t.ending}
	</p>
</article>
