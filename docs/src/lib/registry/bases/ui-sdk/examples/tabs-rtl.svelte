<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const translations = {
		en: {
			overview: "Overview",
			overviewDescription: "Review recent project activity.",
			overviewContent: "You have 12 active projects and 3 pending tasks.",
			analytics: "Analytics",
			analyticsDescription: "Track your site's performance.",
			analyticsContent: "Page views increased by 25% this month.",
			reports: "Reports",
			reportsDescription: "View and download your reports.",
			reportsContent: "You have five reports ready to export.",
			settings: "Settings",
			settingsDescription: "Manage your account preferences.",
			settingsContent: "Set notification, security, and theme preferences.",
			project: "Project dashboard",
		},
		ar: {
			overview: "نظرة عامة",
			overviewDescription: "راجع نشاط المشاريع.",
			overviewContent: "لديك ١٢ مشروعًا نشطًا و٣ مهام معلّقة.",
			analytics: "التحليلات",
			analyticsDescription: "تابع أداء موقعك.",
			analyticsContent: "زادت مشاهدات الصفحات بنسبة ٢٥٪ هذا الشهر.",
			reports: "التقارير",
			reportsDescription: "اعرض تقاريرك ونزّلها.",
			reportsContent: "لديك ٥ تقارير جاهزة للتصدير.",
			settings: "الإعدادات",
			settingsDescription: "أدر تفضيلات حسابك.",
			settingsContent: "اضبط الإشعارات والأمان والسمات.",
			project: "لوحة المشروع",
		},
		he: {
			overview: "סקירה כללית",
			overviewDescription: "עיינו בפעילות האחרונה של הפרויקטים.",
			overviewContent: "יש לכם 12 פרויקטים פעילים ו־3 משימות ממתינות.",
			analytics: "נתוני שימוש",
			analyticsDescription: "עקבו אחר ביצועי האתר.",
			analyticsContent: "מספר הצפיות בדפים עלה ב־25% החודש.",
			reports: "דוחות",
			reportsDescription: "הציגו והורידו את הדוחות שלכם.",
			reportsContent: "חמישה דוחות מוכנים לייצוא.",
			settings: "הגדרות",
			settingsDescription: "נהלו את העדפות החשבון.",
			settingsContent: "שנו העדפות התראות, אבטחה וערכות נושא.",
			project: "לוח בקרה לפרויקט",
		},
	};
	const t = $derived(translations[locale()]);

	const tabs = $derived([
		{
			value: "overview",
			label: t.overview,
			description: t.overviewDescription,
			content: t.overviewContent,
		},
		{
			value: "analytics",
			label: t.analytics,
			description: t.analyticsDescription,
			content: t.analyticsContent,
		},
		{
			value: "reports",
			label: t.reports,
			description: t.reportsDescription,
			content: t.reportsContent,
		},
		{
			value: "settings",
			label: t.settings,
			description: t.settingsDescription,
			content: t.settingsContent,
		},
	]);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-sm">
	<Tabs.Root defaultValue="overview">
		<Tabs.List aria-label={t.project}>
			{#each tabs as tab (tab.value)}
				<Tabs.Trigger value={tab.value}>{tab.label}</Tabs.Trigger>
			{/each}
		</Tabs.List>
		{#each tabs as tab (tab.value)}
			<Tabs.Content value={tab.value}>
				<Card.Root>
					<Card.Header>
						<Card.Title>{tab.label}</Card.Title>
						<Card.Description>{tab.description}</Card.Description>
					</Card.Header>
					<Card.Content class="text-sm text-muted-foreground">{tab.content}</Card.Content>
				</Card.Root>
			</Tabs.Content>
		{/each}
	</Tabs.Root>
</div>
