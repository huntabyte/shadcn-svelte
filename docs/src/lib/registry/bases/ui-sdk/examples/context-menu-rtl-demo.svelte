<script lang="ts">
	import * as ContextMenu from "$lib/registry/bases/ui-sdk/ui/context-menu/index.js";
	import { useRtlPreviewLocale } from "$lib/registry/rtl-preview-locale.js";

	const locale = useRtlPreviewLocale();
	const text = $derived(
		{
			en: {
				context: "Context menu",
				click: "Right-click here",
				hold: "Touch and hold here",
				navigation: "Navigation",
				back: "Back",
				forward: "Forward",
				reload: "Reload",
				tools: "More tools",
				save: "Save page…",
				shortcut: "Create a shortcut…",
				delete: "Delete",
				bookmarks: "Show bookmarks",
				profiles: "Profiles",
				layla: "Layla",
				samir: "Samir",
			},
			ar: {
				context: "قائمة السياق",
				click: "انقر بزر الفأرة الأيمن هنا",
				hold: "اضغط مطولًا هنا",
				navigation: "التنقّل",
				back: "رجوع",
				forward: "تقدّم",
				reload: "إعادة تحميل",
				tools: "المزيد من الأدوات",
				save: "حفظ الصفحة…",
				shortcut: "إنشاء اختصار…",
				delete: "حذف",
				bookmarks: "إظهار الإشارات المرجعية",
				profiles: "الملفات الشخصية",
				layla: "ليلى",
				samir: "سمير",
			},
			he: {
				context: "תפריט הקשר",
				click: "לחצו כאן בלחצן הימני",
				hold: "לחצו כאן לחיצה ממושכת",
				navigation: "ניווט",
				back: "חזרה",
				forward: "קדימה",
				reload: "טעינה מחדש",
				tools: "כלים נוספים",
				save: "שמירת הדף…",
				shortcut: "יצירת קיצור דרך…",
				delete: "מחיקה",
				bookmarks: "הצגת סימניות",
				profiles: "פרופילים",
				layla: "ליילה",
				samir: "סמיר",
			},
		}[locale()]
	);

	let showBookmarks = $state(true);
	let person = $state("layla");
</script>

<div dir={locale() === "en" ? "ltr" : "rtl"} lang={locale()} class="w-full max-w-xs">
	<ContextMenu.Root>
		<ContextMenu.Trigger
			role="group"
			tabindex={0}
			aria-keyshortcuts="Shift+F10"
			aria-label={text.context}
			class="flex aspect-video items-center justify-center rounded-xl border border-dashed text-sm focus-visible:outline-2 focus-visible:outline-ring"
		>
			<span class="hidden pointer-fine:inline">{text.click}</span>
			<span class="hidden pointer-coarse:inline">{text.hold}</span>
		</ContextMenu.Trigger>
		<ContextMenu.Content aria-label={text.context}>
			<ContextMenu.Group>
				<ContextMenu.Label>{text.navigation}</ContextMenu.Label>
				<ContextMenu.Item value="back"
					>{text.back} <ContextMenu.Shortcut dir="ltr">⌘[</ContextMenu.Shortcut></ContextMenu.Item
				>
				<ContextMenu.Item value="forward" disabled
					>{text.forward}
					<ContextMenu.Shortcut dir="ltr">⌘]</ContextMenu.Shortcut></ContextMenu.Item
				>
				<ContextMenu.Item value="reload"
					>{text.reload} <ContextMenu.Shortcut dir="ltr">⌘R</ContextMenu.Shortcut></ContextMenu.Item
				>
			</ContextMenu.Group>
			<ContextMenu.Sub>
				<ContextMenu.SubTrigger>{text.tools}</ContextMenu.SubTrigger>
				<ContextMenu.SubContent>
					<ContextMenu.Item value="save">{text.save}</ContextMenu.Item>
					<ContextMenu.Item value="shortcut">{text.shortcut}</ContextMenu.Item>
					<ContextMenu.Item value="delete" variant="destructive">{text.delete}</ContextMenu.Item>
				</ContextMenu.SubContent>
			</ContextMenu.Sub>
			<ContextMenu.Separator />
			<ContextMenu.CheckboxItem value="bookmarks" bind:checked={showBookmarks}
				>{text.bookmarks}</ContextMenu.CheckboxItem
			>
			<ContextMenu.RadioGroup bind:value={person}>
				<ContextMenu.Label>{text.profiles}</ContextMenu.Label>
				<ContextMenu.RadioItem value="layla">{text.layla}</ContextMenu.RadioItem>
				<ContextMenu.RadioItem value="samir">{text.samir}</ContextMenu.RadioItem>
			</ContextMenu.RadioGroup>
		</ContextMenu.Content>
	</ContextMenu.Root>
</div>
