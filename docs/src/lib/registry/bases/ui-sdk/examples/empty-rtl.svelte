<script lang="ts">
	import ArrowUpRightIcon from "@lucide/svelte/icons/arrow-up-right";
	import FolderCodeIcon from "@tabler/icons-svelte/icons/folder-code";
	import * as Empty from "$lib/registry/bases/ui-sdk/ui/empty/index.js";
	import { Button } from "$lib/registry/bases/ui-sdk/ui/button/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				title: "No projects yet",
				description: "Create your first project to get started.",
				create: "Create project",
				import: "Import project",
				learn: "Learn more",
			},
			ar: {
				title: "لا توجد مشاريع بعد",
				description: "لم تنشئ أي مشاريع بعد. أنشئ مشروعك الأول للبدء.",
				create: "إنشاء مشروع",
				import: "استيراد مشروع",
				learn: "معرفة المزيد",
			},
			he: {
				title: "עדיין אין פרויקטים",
				description: "צרו את הפרויקט הראשון כדי להתחיל.",
				create: "יצירת פרויקט",
				import: "ייבוא פרויקט",
				learn: "מידע נוסף",
			},
		}[locale()]
	);
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full">
	<Empty.Root>
		<Empty.Header>
			<Empty.Media variant="icon">
				<FolderCodeIcon />
			</Empty.Media>
			<Empty.Title>{text.title}</Empty.Title>
			<Empty.Description>{text.description}</Empty.Description>
		</Empty.Header>
		<Empty.Content class="flex-row justify-center gap-2">
			<Button>{text.create}</Button>
			<Button variant="outline">{text.import}</Button>
		</Empty.Content>
		<Button variant="link" href="##" class="text-muted-foreground" size="sm">
			{text.learn}
			<ArrowUpRightIcon class="rtl:scale-x-[-1]" />
		</Button>
	</Empty.Root>
</div>
