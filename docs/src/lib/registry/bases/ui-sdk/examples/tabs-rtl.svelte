<script lang="ts">
	import * as Card from "$lib/registry/bases/ui-sdk/ui/card/index.js";
	import * as Tabs from "$lib/registry/bases/ui-sdk/ui/tabs/index.js";

	const tabs = [
		{
			value: "overview",
			label: "نظرة عامة",
			description: "راجع نشاط المشاريع.",
			content: "لديك ١٢ مشروعًا نشطًا و٣ مهام معلّقة.",
		},
		{
			value: "analytics",
			label: "التحليلات",
			description: "تابع أداء موقعك.",
			content: "زادت مشاهدات الصفحات بنسبة ٢٥٪ هذا الشهر.",
		},
		{
			value: "reports",
			label: "التقارير",
			description: "اعرض تقاريرك ونزّلها.",
			content: "لديك ٥ تقارير جاهزة للتصدير.",
		},
		{
			value: "settings",
			label: "الإعدادات",
			description: "أدر تفضيلات حسابك.",
			content: "اضبط الإشعارات والأمان والسمات.",
		},
	];
</script>

<div dir="rtl" lang="ar" class="w-full max-w-sm">
	<Tabs.Root defaultValue="overview">
		<Tabs.List aria-label="لوحة المشروع">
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
